import { Response } from 'express';
import { AuthenticatedRequest } from '../middleware/auth.js';
import { askTravelAssistant } from '../services/openaiService.js';
export async function askAi(req, res) {
    const { prompt } = req.body;
    if (!prompt)
        return res.status(400).json({ error: 'prompt required' });
    const answer = await askTravelAssistant(prompt);
    res.json({ answer });
}
//# sourceMappingURL=aiController.js.map