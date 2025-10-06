const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');

dotenv.config();

const planTripRoutes = require('./routes/planTrip');
const statesRoutes = require('./routes/states');
const recommendationsRoutes = require('./routes/recommendations');

const app = express();
app.use(cors());
app.use(express.json({ limit: '1mb' }));

app.get('/api/health', (req, res) => {
	res.json({ status: 'ok', service: 'SafarBuddy API' });
});

app.use('/api/plan-trip', planTripRoutes);
app.use('/api/states', statesRoutes);
app.use('/api/recommendations', recommendationsRoutes);

const port = process.env.PORT || 5000;
app.listen(port, () => {
	console.log(`SafarBuddy API listening on port ${port}`);
});
