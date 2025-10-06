const states = require('../data/states.json');

function recommend(req, res) {
	const { mood, budgetInINR, season } = req.query;
	let results = states;

	if (mood) {
		const m = String(mood).toLowerCase();
		results = results.filter((s) => s.themes?.some((t) => t.toLowerCase().includes(m)));
	}
	if (season) {
		const ssn = String(season).toLowerCase();
		results = results.filter((s) => s.bestTime?.toLowerCase().includes(ssn));
	}
	if (budgetInINR) {
		const b = Number(budgetInINR);
		results = results.filter((s) => (s.avgDailyCostINR || 2000) <= b / 3);
	}

	res.json({ success: true, data: results.slice(0, 12).map((s) => ({ slug: s.slug, name: s.name, thumbnail: s.thumbnail })) });
}

module.exports = { recommend };
