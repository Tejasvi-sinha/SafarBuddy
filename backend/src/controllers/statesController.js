const states = require('../data/states.json');

function listStates(req, res) {
	const minimal = states.map((s) => ({
		slug: s.slug,
		name: s.name,
		capital: s.capital,
		region: s.region,
		bestTime: s.bestTime,
		thumbnail: s.thumbnail,
	}));
	res.json({ success: true, data: minimal });
}

function getState(req, res) {
	const { stateName } = req.params;
	const state = states.find((s) => s.slug === stateName.toLowerCase());
	if (!state) return res.status(404).json({ success: false, error: 'Not found' });
	res.json({ success: true, data: state });
}

module.exports = { listStates, getState };
