/**
 * Global Configuration and Service Initialization
 */

import { initializeApp } from 'firebase-admin/app';
import { getFirestore, FieldValue } from 'firebase-admin/firestore';
import { getAuth } from 'firebase-admin/auth';
import { getFunctions } from 'firebase-admin/functions';
import { VertexAI } from '@google-cloud/vertexai';
import cors from 'cors';

// Initialize Firebase Admin
initializeApp();

export const db = getFirestore();
export { FieldValue };
export const auth = getAuth();
export const queue = getFunctions();

// Vertex AI Client
export const vertexAI = new VertexAI({
    project: process.env.GCP_PROJECT || process.env.GCLOUD_PROJECT || 'dreambees-alchemist',
    location: 'us-central1'
});

// CORS Configuration
export const corsHandler = cors({
    origin: [
        'http://localhost:5173',
        'http://localhost:3000',
        'https://mariecoder-v1.web.app',
        'https://dreambees-alchemist.web.app',
        'https://marie-coder.web.app',
        'https://marie-coder.firebaseapp.com',
    ],
    methods: ['GET', 'POST', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
    credentials: true,
});

// Neural Gateway Configuration
export const MODEL_MAPPING: Record<string, string> = {
    'gemini-3-flash': 'gemini-3-flash-preview',
    'gemini-3.1-pro': 'gemini-3.1-pro-preview',
    'neural-flash': 'gemini-3-flash-preview',
    'neural-pro': 'gemini-3.1-pro-preview',
    'gemini-3-flash-preview': 'gemini-3-flash-preview',
    'gemini-3.1-pro-preview': 'gemini-3.1-pro-preview',
    'glm-4.7-flash': '@cf/zai-org/glm-4.7-flash',
    'neural-glm': '@cf/zai-org/glm-4.7-flash'
};

// Cognitive Quota Configuration
export const PLAN_LIMITS = {
    free: { name: 'Initiate', creditsPer5h: 150000, resetIntervalHours: 5 },
    pro: { name: 'Pro', creditsPer5h: 1500000, resetIntervalHours: 5 },
    max: { name: 'Foundations', creditsPer5h: 7500000, resetIntervalHours: 5 },
    team: { name: 'Synapse', creditsPer5h: 30000000, resetIntervalHours: 5 }
};

export const CREDIT_WEIGHTS: Record<string, number> = {
    'gemini-3-flash': 1,      // 1 credit per 1k tokens
    'gemini-3.1-pro': 10,     // 10 credits per 1k tokens
    'neural-flash': 1,
    'neural-pro': 10,
    'glm-4.7-flash': 0.6,
    'neural-glm': 0.6
};

export const TIER_MODELS = {
    free: ['glm-4.7-flash', 'neural-glm', 'gemini-3-flash', 'neural-flash'],
    pro: ['gemini-3-flash', 'gemini-3.1-pro', 'neural-flash', 'neural-pro', 'glm-4.7-flash'],
    max: ['gemini-3-flash', 'gemini-3.1-pro', 'neural-flash', 'neural-pro', 'glm-4.7-flash'],
    team: ['gemini-3-flash', 'gemini-3.1-pro', 'neural-flash', 'neural-pro', 'glm-4.7-flash']
};

export const AVAILABLE_MODELS = [

    {
        id: 'gemini-3-flash',
        name: 'Gemini 3 Flash',
        created: 1734393600, // Dec 17, 2025
        owned_by: 'google',
        context_length: 1048576,
        pricing: { prompt: '0.0000001', completion: '0.0000004' }
    },
    {
        id: 'gemini-3.1-pro',
        name: 'Gemini 3.1 Pro',
        created: 1739923200, // Feb 19, 2026
        owned_by: 'google',
        context_length: 1048576,
        pricing: { prompt: '0.00000125', completion: '0.000005' }
    },
    {
        id: 'glm-4.7-flash',
        name: 'GLM 4.7 Flash',
        created: 1739923200,
        owned_by: 'zai-org',
        context_length: 131072,
        pricing: { prompt: '0.00000006', completion: '0.0000004' }
    }
];

export const MODEL_PRICING: Record<string, { prompt: number, completion: number }> = {
    'gemini-3-flash': { prompt: 0.0000001, completion: 0.0000004 },
    'gemini-3.1-pro': { prompt: 0.00000125, completion: 0.000005 },
    'glm-4.7-flash': { prompt: 0.00000006, completion: 0.0000004 }
};
