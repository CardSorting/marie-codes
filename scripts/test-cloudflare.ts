import { createCloudflareProvider } from '../src/provider.js';

async function testCloudflare() {
    const accountId = process.env.CLOUDFLARE_ACCOUNT_ID;
    const apiToken = process.env.CLOUDFLARE_API_TOKEN;

    if (!accountId || !apiToken) {
        console.error('Missing CLOUDFLARE_ACCOUNT_ID or CLOUDFLARE_API_TOKEN');
        process.exit(1);
    }

    const provider = createCloudflareProvider({ accountId, apiToken });

    try {
        console.log('Testing Cloudflare Non-Streaming...');
        const response = await provider.chat.create({
            model: '@cf/zai-org/glm-4.7-flash',
            messages: [{ role: 'user', content: 'Say "Cloudflare integration works!"' }],
            stream: false
        });

        console.log('Response:', response.choices[0].message.content);
        console.log('Usage:', response.usage);

        console.log('\nTesting Cloudflare Streaming...');
        const stream = await provider.chat.create({
            model: '@cf/zai-org/glm-4.7-flash',
            messages: [{ role: 'user', content: 'Say "Streaming works!"' }],
            stream: true
        });

        process.stdout.write('Stream: ');
        for await (const chunk of stream) {
            const content = chunk.choices[0]?.delta?.content || '';
            process.stdout.write(content);
        }
        console.log('\n\nSUCCESS!');
    } catch (error) {
        console.error('FAILED!', error);
        process.exit(1);
    }
}

testCloudflare();
