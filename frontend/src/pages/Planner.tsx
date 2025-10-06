import { useState, useMemo } from 'react';
import { planTrip } from '../services/api';
import Map from '../components/Map';

export default function Planner() {
	const [input, setInput] = useState('Plan a 6-day trip to Kerala for under ₹30,000 with nature and cultural activities.');
	const [loading, setLoading] = useState(false);
	const [result, setResult] = useState<any>(null);

	async function handlePlan() {
		setLoading(true);
		try {
			const res = await planTrip(input);
			setResult(res?.data);
		} catch (e) {
			console.error(e);
		} finally {
			setLoading(false);
		}
	}

	const mapCenter = useMemo(()=> {
		const firstPoint = result?.itinerary?.[0]?.mapPoints?.[0];
		return firstPoint ? { lat: firstPoint.lat, lng: firstPoint.lng } : { lat: 22.9734, lng: 78.6569 };
	}, [result]);

	const markers = useMemo(()=> {
		const points: Array<{ lat: number; lng: number; label?: string }> = [];
		(result?.itinerary||[]).forEach((day:any, idx:number)=> {
			(day?.mapPoints||[]).forEach((p:any)=> points.push({ lat: p.lat, lng: p.lng, label: String(idx+1) }));
		});
		return points.map(p=> ({ position: { lat: p.lat, lng: p.lng }, label: p.label }));
	}, [result]);

	return (
		<div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
			<h1 className="font-title text-3xl mb-4">AI Trip Planner</h1>
			<div className="flex gap-2 mb-6">
				<input className="flex-1 border rounded px-3 py-2" value={input} onChange={(e)=> setInput(e.target.value)} placeholder="Describe your trip (duration, budget, interests, destinations)" />
				<button onClick={handlePlan} disabled={loading} className="rounded-md bg-sky text-white px-4 py-2">{loading ? 'Planning...' : 'Plan'}</button>
			</div>

			{result && (
				<div className="grid gap-6">
					<Map center={mapCenter} markers={markers} height={320} zoom={6} />
					<div className="grid gap-4">
						{Array.isArray(result.itinerary) && result.itinerary.map((day: any, idx: number)=> (
							<div key={idx} className="border rounded p-4">
								<div className="font-medium mb-1">Day {idx+1}: {day.title}</div>
								<ul className="list-disc pl-5 text-slate-700">
									{day.activities?.map((a: string, i: number)=> <li key={i}>{a}</li>)}
								</ul>
							</div>
						))}
					</div>
				</div>
			)}
		</div>
	);
}
