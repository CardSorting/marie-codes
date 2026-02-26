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
    project: process.env.GCLOUD_PROJECT || 'dreambees-alchemist',
    location: 'us-central1'
});

// CORS Configuration
export const corsHandler = cors({
    origin: [
        'http://localhost:5173',
        'http://localhost:3000',
        'https://dreambees-alchemist.web.app',
        'https://dreambees-alchemist.firebaseapp.com',
    ],
    methods: ['GET', 'POST', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
    credentials: true,
});

// Model Constants
export const MODEL_MAPPING: Record<string, string> = {
    'gemini-3-flash': 'gemini-3-flash-preview',
    'gemini-3-pro': 'gemini-3-pro-preview',
    'gemini-3-flash-preview': 'gemini-3-flash-preview',
    'gemini-3-pro-preview': 'gemini-3-pro-preview',
    'gemini-2.5-flash': 'gemini-2.5-flash-preview-05-20',
    'gemini-2.5-pro': 'gemini-2.5-pro-preview-05-06'
};

// Plan and Quota Configuration
export const PLAN_LIMITS = {
    free: { creditsPer5h: 100000, resetIntervalHours: 5 },
    pro: { creditsPer5h: 1000000, resetIntervalHours: 5 },
    max: { creditsPer5h: 5000000, resetIntervalHours: 5 },
    team: { creditsPer5h: 25000000, resetIntervalHours: 5 }
};

export const CREDIT_WEIGHTS: Record<string, number> = {
    'gemini-3-flash': 1,      // 1 credit per 1k tokens
    'gemini-3-pro': 10,       // 10 credits per 1k tokens
    'gemini-2.5-flash': 1,
    'gemini-2.5-pro': 10
};

export const TIER_MODELS = {
    free: ['gemini-3-flash', 'gemini-2.5-flash'],
    pro: ['gemini-3-flash', 'gemini-3-pro', 'gemini-2.5-flash', 'gemini-2.5-pro'],
    max: ['gemini-3-flash', 'gemini-3-pro', 'gemini-2.5-flash', 'gemini-2.5-pro'], // Add Ultra here if available
    team: ['gemini-3-flash', 'gemini-3-pro', 'gemini-2.5-flash', 'gemini-2.5-pro']
};

export const AVAILABLE_MODELS = [

    {
        id: 'gemini-3-flash',
        name: 'Gemini 3 Flash',
        created: 1704067200,
        owned_by: 'google',
        context_length: 1048576,
        pricing: { prompt: '0.0000001', completion: '0.0000004' }
    },
    {
        id: 'gemini-3-pro',
        name: 'Gemini 3 Pro',
        created: 1704067200,
        owned_by: 'google',
        context_length: 1048576,
        pricing: { prompt: '0.00000125', completion: '0.000005' }
    },
    {
        id: 'gemini-2.5-flash',
        name: 'Gemini 2.5 Flash',
        created: 1704067200,
        owned_by: 'google',
        context_length: 1048576,
        pricing: { prompt: '0.0000001', completion: '0.0000004' }
    },
    {
        id: 'gemini-2.5-pro',
        name: 'Gemini 2.5 Pro',
        created: 1704067200,
        owned_by: 'google',
        context_length: 1048576,
        pricing: { prompt: '0.00000125', completion: '0.000005' }
    }
];

export const MODEL_PRICING: Record<string, { prompt: number, completion: number }> = {
    'gemini-3-flash': { prompt: 0.0000001, completion: 0.0000004 },
    'gemini-3-pro': { prompt: 0.00000125, completion: 0.000005 },
    'gemini-2.5-flash': { prompt: 0.0000001, completion: 0.0000004 },
    'gemini-2.5-pro': { prompt: 0.00000125, completion: 0.000005 }
};
