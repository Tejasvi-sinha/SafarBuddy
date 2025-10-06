const { z } = require('zod');
const { getOpenAIClient } = require('../utils/openaiClient');

const planTripSchema = z.object({
	query: z.string().min(10).max(500),
	preferences: z
		.object({
			budgetInINR: z.number().int().positive().optional(),
			days: z.number().int().positive().optional(),
			state: z.string().optional(),
			interests: z.array(z.string()).optional(),
		})
		.optional(),
});

async function planTrip(req, res) {
	try {
		const { query, preferences } = planTripSchema.parse(req.body);
		const openai = getOpenAIClient();

		const systemPrompt = `You are SafarBuddy, an AI travel planner focused on India. Return a concise JSON with keys: itinerary (array of days with title, activities, mapPoints), attractions (array), accommodations (array with budget tier and approxCostINR), food (array), transport (array with mode and segments), costBreakdown (object), tips (array). Use locations that exist and distances/time that are realistic within India. Keep currency in INR and limit total tokens.`;
		const userPrompt = `Plan a trip based on: ${query}. Preferences: ${JSON.stringify(
			preferences || {}
		)}.`;

		const response = await openai.chat.completions.create({
			model: 'gpt-4o-mini',
			messages: [
				{ role: 'system', content: systemPrompt },
				{ role: 'user', content: userPrompt },
			],
			temperature: 0.7,
			max_tokens: 900,
		});

		const content = response.choices?.[0]?.message?.content || '{}';
		let parsed;
		try {
			parsed = JSON.parse(content);
		} catch (e) {
			parsed = { raw: content };
		}
		res.json({ success: true, data: parsed });
	} catch (err) {
		res.status(400).json({ success: false, error: err.message });
	}
}

module.exports = { planTrip };
