/**
 * Centralized Wallet & Ledger Service
 * Handles atomic credit transactions and immutable audit trails.
 */
export interface Wallet {
    userId: string;
    balance: number;
    reservedBalance: number;
    lastLedgerHash: string;
    pockets?: {
        subscription: number;
        promotional: number;
        purchased: number;
    };
    updatedAt: any;
}
export type TransactionType = 'USAGE' | 'REFILL' | 'BONUS' | 'CORRECTION' | 'REFUND' | 'RESERVATION' | 'SETTLEMENT';
export interface LedgerEntry {
    userId: string;
    amount: number;
    type: TransactionType;
    referenceId: string;
    metadata?: any;
    previousHash: string;
    currentHash: string;
    timestamp: any;
}
/**
 * Atomic Debit Credits with Hashed Chaining
 */
export declare function debitCredits(userId: string, amount: number, referenceId: string, metadata?: any): Promise<void>;
/**
 * Atomic Credit Credits with Hashed Chaining
 */
export declare function creditCredits(userId: string, amount: number, type: TransactionType, referenceId: string, metadata?: any): Promise<void>;
/**
 * Reserve Credits (Locking)
 */
export declare function reserveCredits(userId: string, amount: number, referenceId: string): Promise<void>;
/**
 * Settle Credits (Unlocking and partial debit)
 */
export declare function settleCredits(userId: string, reservedAmount: number, actualAmount: number, referenceId: string): Promise<void>;
/**
 * Create a Wallet Snapshot
 */
export declare function createSnapshot(userId: string): Promise<void>;
/**
 * Get Wallet State
 */
export declare function getWallet(userId: string): Promise<Wallet | null>;
/**
 * Get Recent Ledger Transactions
 */
export declare function getLedgerHistory(userId: string, limit?: number): Promise<LedgerEntry[]>;
