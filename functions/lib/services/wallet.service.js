/**
 * Centralized Wallet & Ledger Service
 * Handles atomic credit transactions and immutable audit trails.
 */
import { db, FieldValue } from '../config.js';
import { logger } from 'firebase-functions';
import { createHash } from 'crypto';
/**
 * Helper to generate a hashed ledger entry and update wallet hash
 */
async function createHashedLedger(transaction, walletRef, walletData, entry) {
    const ledgerRef = db.collection('mariecoder_ledger').doc();
    const timestamp = new Date();
    const previousHash = walletData.lastLedgerHash || '0'.repeat(64);
    // Generate current hash
    const dataToHash = `${previousHash}|${entry.userId}|${entry.amount}|${entry.type}|${entry.referenceId}|${timestamp.toISOString()}`;
    const currentHash = createHash('sha256').update(dataToHash).digest('hex');
    const fullEntry = {
        ...entry,
        previousHash,
        currentHash,
        timestamp: FieldValue.serverTimestamp()
    };
    transaction.set(ledgerRef, fullEntry);
    transaction.update(walletRef, {
        lastLedgerHash: currentHash,
        updatedAt: FieldValue.serverTimestamp()
    });
    return currentHash;
}
/**
 * Atomic Debit Credits with Hashed Chaining
 */
export async function debitCredits(userId, amount, referenceId, metadata) {
    if (amount <= 0)
        return;
    const walletRef = db.collection('mariecoder_wallets').doc(userId);
    try {
        await db.runTransaction(async (transaction) => {
            const walletDoc = await transaction.get(walletRef);
            let walletData;
            if (!walletDoc.exists) {
                walletData = {
                    userId,
                    balance: 0,
                    reservedBalance: 0,
                    lastLedgerHash: '',
                    updatedAt: FieldValue.serverTimestamp()
                };
            }
            else {
                walletData = walletDoc.data();
            }
            // Update Wallet Balance
            transaction.set(walletRef, {
                balance: FieldValue.increment(-amount),
                updatedAt: FieldValue.serverTimestamp()
            }, { merge: true });
            // Create Hashed Ledger Entry
            await createHashedLedger(transaction, walletRef, walletData, {
                userId,
                amount: -amount,
                type: 'USAGE',
                referenceId,
                metadata
            });
        });
        logger.info('Debit successful', { userId, amount, referenceId });
    }
    catch (error) {
        logger.error('Debit transaction failed', { userId, amount, referenceId, error });
        throw error;
    }
}
/**
 * Atomic Credit Credits with Hashed Chaining
 */
export async function creditCredits(userId, amount, type, referenceId, metadata) {
    if (amount <= 0)
        return;
    const walletRef = db.collection('mariecoder_wallets').doc(userId);
    try {
        await db.runTransaction(async (transaction) => {
            const walletDoc = await transaction.get(walletRef);
            let walletData;
            if (!walletDoc.exists) {
                walletData = {
                    userId,
                    balance: 0,
                    reservedBalance: 0,
                    lastLedgerHash: '',
                    updatedAt: FieldValue.serverTimestamp()
                };
            }
            else {
                walletData = walletDoc.data();
            }
            // Update Wallet
            transaction.set(walletRef, {
                balance: FieldValue.increment(amount),
                updatedAt: FieldValue.serverTimestamp()
            }, { merge: true });
            // Create Hashed Ledger Entry
            await createHashedLedger(transaction, walletRef, walletData, {
                userId,
                amount,
                type,
                referenceId,
                metadata
            });
        });
        logger.info('Credit successful', { userId, amount, type, referenceId });
    }
    catch (error) {
        logger.error('Credit transaction failed', { userId, amount, type, referenceId, error });
        throw error;
    }
}
/**
 * Reserve Credits (Locking)
 */
export async function reserveCredits(userId, amount, referenceId) {
    const walletRef = db.collection('mariecoder_wallets').doc(userId);
    try {
        await db.runTransaction(async (transaction) => {
            const walletDoc = await transaction.get(walletRef);
            let walletData;
            if (!walletDoc.exists) {
                walletData = {
                    userId,
                    balance: 0,
                    reservedBalance: 0,
                    lastLedgerHash: '',
                    updatedAt: FieldValue.serverTimestamp()
                };
            }
            else {
                walletData = walletDoc.data();
            }
            // Check if enough available (balance - reservedBalance)
            const available = walletData.balance - (walletData.reservedBalance || 0);
            if (available < amount) {
                throw new Error(`Insufficient credits for reservation. Required: ${amount}, Available: ${available}`);
            }
            // Update Wallet
            transaction.set(walletRef, {
                reservedBalance: FieldValue.increment(amount),
                updatedAt: FieldValue.serverTimestamp()
            }, { merge: true });
            // Create Hashed Ledger Entry
            await createHashedLedger(transaction, walletRef, walletData, {
                userId,
                amount: 0, // Reservation doesn't change total balance yet
                type: 'RESERVATION',
                referenceId,
                metadata: { reservedAmount: amount }
            });
        });
        logger.info('Credits reserved', { userId, amount, referenceId });
    }
    catch (error) {
        logger.error('Credit reservation failed', { userId, amount, referenceId, error });
        throw error;
    }
}
/**
 * Settle Credits (Unlocking and partial debit)
 */
export async function settleCredits(userId, reservedAmount, actualAmount, referenceId) {
    const walletRef = db.collection('mariecoder_wallets').doc(userId);
    try {
        await db.runTransaction(async (transaction) => {
            const walletDoc = await transaction.get(walletRef);
            if (!walletDoc.exists)
                throw new Error('Wallet not found for settlement');
            const walletData = walletDoc.data();
            // 1. Release Reservation
            // 2. Debit actual credits
            transaction.update(walletRef, {
                reservedBalance: FieldValue.increment(-reservedAmount),
                balance: FieldValue.increment(-actualAmount),
                updatedAt: FieldValue.serverTimestamp()
            });
            // Create Hashed Ledger Entry
            await createHashedLedger(transaction, walletRef, walletData, {
                userId,
                amount: -actualAmount,
                type: 'SETTLEMENT',
                referenceId,
                metadata: { reservedAmount, actualAmount }
            });
        });
        logger.info('Credits settled', { userId, actualAmount, referenceId });
    }
    catch (error) {
        logger.error('Credit settlement failed', { userId, actualAmount, referenceId, error });
        throw error;
    }
}
/**
 * Create a Wallet Snapshot
 */
export async function createSnapshot(userId) {
    const wallet = await getWallet(userId);
    if (!wallet)
        return;
    await db.collection('mariecoder_wallet_snapshots').add({
        ...wallet,
        snapshotTimestamp: FieldValue.serverTimestamp()
    });
    logger.info('Wallet snapshot created', { userId });
}
/**
 * Get Wallet State
 */
export async function getWallet(userId) {
    const doc = await db.collection('mariecoder_wallets').doc(userId).get();
    if (!doc.exists)
        return null;
    return doc.data();
}
/**
 * Get Recent Ledger Transactions
 */
export async function getLedgerHistory(userId, limit = 20) {
    const snapshot = await db.collection('mariecoder_ledger')
        .where('userId', '==', userId)
        .orderBy('timestamp', 'desc')
        .limit(limit)
        .get();
    return snapshot.docs.map(doc => {
        const data = doc.data();
        return {
            ...data,
            timestamp: data.timestamp?.toDate ? data.timestamp.toDate() : data.timestamp
        };
    });
}
//# sourceMappingURL=wallet.service.js.map