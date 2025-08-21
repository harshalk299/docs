import OpenAI from 'openai';
import { env } from '../config/env.js';
export const openai = new OpenAI({ apiKey: env.openAiApiKey });
export async function askTravelAssistant(prompt) {
    if (!env.openAiApiKey) {
        return 'OpenAI API key not configured. Set OPENAI_API_KEY to enable AI assistant.';
    }
    const systemInstruction = 'You are TripMate, a smart travel assistant. Provide concise, practical travel planning help, hotel and tour suggestions, packing tips, safety guidance, and local insights. Ask clarifying questions when needed.';
    const response = await openai.chat.completions.create({
        model: 'gpt-4o-mini',
        messages: [
            { role: 'system', content: systemInstruction },
            { role: 'user', content: prompt },
        ],
        temperature: 0.4,
    });
    return response.choices[0]?.message?.content || '';
}
//# sourceMappingURL=openaiService.js.map