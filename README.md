# MarieCoder AI Provider

An OpenRouter-style AI provider using Google Vertex AI to access Gemini 3 Flash and Gemini 3 Pro models. Provides an OpenAI-compatible interface for easy integration with existing tools and libraries.

## Features

- **OpenAI-Compatible API**: Use the same interface as OpenAI/OpenRouter
- **Model Aliases**: Friendly names like `gemini-3-flash` and `gemini-3-pro`
- **Streaming Support**: Server-Sent Events (SSE) streaming
- **Multimodal**: Support for text and image inputs
- **Firebase Integration**: Usage logging, API key management, and serverless deployment

## Installation

```bash
# Clone or copy to your project
cd /Users/bozoegg/Desktop/MarieCoder

# Install dependencies
npm install

# Build the project
npm run build
```

## Usage

### As a Library

```typescript
import { createGeminiProvider } from 'mariecoder';

const provider = createGeminiProvider();

// Non-streaming completion
const completion = await provider.chat.completions.create({
    model: 'gemini-3-flash',
    messages: [
        { role: 'user', content: 'Hello, how are you?' }
    ]
});

console.log(completion.choices[0].message.content);

// Streaming completion
const stream = await provider.chat.completions.create({
    model: 'gemini-3-pro',
    messages: [
        { role: 'system', content: 'You are a helpful assistant.' },
        { role: 'user', content: 'Tell me a story' }
    ],
    stream: true
});

for await (const chunk of stream) {
    process.stdout.write(chunk.choices[0]?.delta?.content || '');
}
```

### As a REST API (Firebase Functions)

```bash
# Deploy to Firebase
cd functions
npm install
cd ..
firebase deploy --only functions
```

#### API Endpoints

**GET /v1/models**
List available models.

**POST /v1/chat/completions**
Create a chat completion.

```bash
curl -X POST https://YOUR_REGION-YOUR_PROJECT.cloudfunctions.net/chatCompletions \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "model": "gemini-3-flash",
    "messages": [{"role": "user", "content": "Hello!"}]
  }'
```

## Available Models

| Alias | Vertex AI Model | Description |
|-------|-----------------|-------------|
| `gemini-3-flash` | gemini-3-flash-preview | Gemini 3 Flash (Preview) - Fast, efficient model |
| `gemini-3-pro` | gemini-3-pro-preview | Gemini 3 Pro (Preview) - Advanced reasoning with 1M token context |
| `gemini-2.5-flash` | gemini-2.5-flash-preview-05-20 | Gemini 2.5 Flash |
| `gemini-2.5-pro` | gemini-2.5-pro-preview-05-06 | Gemini 2.5 Pro |

### Gemini 3 Pro Features
- **1M token context window** - Process vast datasets and complex problems
- **Thinking level control** - Balance reasoning complexity, latency, and cost
- **Multimodal inputs** - Text, images, audio, video, PDFs
- **65,536 max output tokens**
- **Knowledge cutoff**: January 2025

## Configuration

### Environment Variables

```bash
# .env
GOOGLE_CLOUD_PROJECT=dreambees-alchemist
VERTEX_AI_LOCATION=us-central1
```

### Provider Configuration

```typescript
import { GeminiProvider } from 'mariecoder';

const provider = new GeminiProvider({
    projectId: 'your-project-id',
    location: 'us-central1'
});
```

## API Key Management

API keys are stored in Firestore under the `apiKeys` collection. Each key document should have:

```typescript
{
    name: string;        // Friendly name
    userId: string;      // Owner user ID
    active: boolean;     // Whether key is active
    createdAt: Date;     // Creation timestamp
    rateLimit?: {
        requestsPerMinute: number;
        requestsPerDay: number;
    }
}
```

## Project Structure

```
MarieCoder/
├── package.json
├── tsconfig.json
├── firebase.json
├── .firebaserc
├── .env.example
├── src/
│   ├── index.ts          # Main exports
│   ├── provider.ts       # GeminiProvider class
│   ├── types.ts          # TypeScript interfaces
│   ├── models.ts         # Model configurations
│   └── utils.ts          # Helper functions
└── functions/
    ├── package.json
    ├── tsconfig.json
    └── src/
        └── index.ts      # Firebase Functions
```

## Development

```bash
# Build library
npm run build

# Build functions
cd functions && npm run build

# Serve functions locally
cd functions && npm run serve

# Deploy functions
firebase deploy --only functions
```

## License

MIT