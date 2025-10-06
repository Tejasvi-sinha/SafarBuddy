import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';

export default function Destinations() {
	const [states, setStates] = useState<any[]>([]);
	const [mood, setMood] = useState('');
	const [season, setSeason] = useState('');
	const [budget, setBudget] = useState('');

	async function loadAll() {
		const r = await axios.get('/api/states');
		setStates(r.data?.data || []);
	}
	async function loadRecs() {
		const params: any = {};
		if (mood) params.mood = mood;
		if (season) params.season = season;
		if (budget) params.budgetInINR = budget;
		const r = await axios.get('/api/recommendations', { params });
		if (r.data?.data?.length) setStates(r.data.data); else await loadAll();
	}

	useEffect(()=> { loadAll(); },[]);
	useEffect(()=> { loadRecs(); }, [mood, season, budget]);

	return (
		<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
			<h1 className="font-title text-3xl mb-4">Destinations</h1>
			<div className="flex flex-wrap gap-3 mb-6">
				<input className="border rounded px-3 py-2" placeholder="Mood (nature, heritage, beach)" value={mood} onChange={(e)=> setMood(e.target.value)} />
				<input className="border rounded px-3 py-2" placeholder="Season (winter, summer, monsoon)" value={season} onChange={(e)=> setSeason(e.target.value)} />
				<input className="border rounded px-3 py-2" placeholder="Budget (INR)" value={budget} onChange={(e)=> setBudget(e.target.value)} />
			</div>
			<div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
				{states.map((s)=> (
					<Link to={`/states/${s.slug}`} key={s.slug} className="border rounded-lg overflow-hidden hover:shadow">
						<div className="h-32 bg-slate-100" style={{backgroundImage:`url(${s.thumbnail})`, backgroundSize:'cover', backgroundPosition:'center'}} />
						<div className="p-3">
							<div className="font-medium">{s.name}</div>
							{s.bestTime && <div className="text-xs text-slate-500">Best time: {s.bestTime}</div>}
						</div>
					</Link>
				))}
			</div>
		</div>
	);
}
