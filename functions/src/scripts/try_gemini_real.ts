/**
 * Simple script to test Vertex AI Gemini connectivity directly.
 * Run with: npx tsx src/scripts/try_gemini_real.ts
 */

import { VertexAI } from '@google-cloud/vertexai';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

async function main() {
    const project = process.env.VITE_FIREBASE_PROJECT_ID || 'marie-coder';
    const location = 'us-central1';

    console.log(`Connecting to Vertex AI in project: ${project}, location: ${location}...`);

    const vertexAI = new VertexAI({ project, location });
    const model = vertexAI.getGenerativeModel({ model: 'gemini-1.5-flash' });

    const request = {
        contents: [{ role: 'user', parts: [{ text: 'Respond with "Gemini is online!" if you can hear me.' }] }],
    };

    try {
        console.log('Sending request to Gemini...');
        const result = await model.generateContent(request);
        const response = await result.response;
        const text = response.candidates?.[0]?.content?.parts?.[0]?.text;

        console.log('\n--- Gemini Response ---');
        console.log(text);
        console.log('-----------------------\n');

        if (text?.includes('online')) {
            console.log('✅ Gemini integration verified!');
        } else {
            console.log('⚠️ Received unexpected response.');
        }
    } catch (error) {
        console.error('❌ Error connecting to Gemini:');
        console.error(error);
        console.log('\nTip: Ensure you have set up Application Default Credentials (ADC) or are running in a GCP environment.');
    }
}

main();
