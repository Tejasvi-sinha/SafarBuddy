import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import Map from '../components/Map';

export default function StateDetail() {
	const { stateSlug } = useParams();
	const [stateData, setStateData] = useState<any>(null);

	useEffect(()=> {
		if (!stateSlug) return;
		axios.get(`/api/states/${stateSlug}`).then(r=> setStateData(r.data?.data)).catch(console.error);
	}, [stateSlug]);

	if (!stateData) return <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">Loading...</div>;

	return (
		<div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
			<h1 className="font-title text-3xl mb-2">{stateData.name}</h1>
			<div className="text-slate-600 mb-6">Capital: {stateData.capital} · Best time: {stateData.bestTime}</div>
			<div className="grid gap-6 md:grid-cols-2">
				<div>
					<h2 className="font-medium mb-2">Highlights</h2>
					<ul className="list-disc pl-5 text-slate-700">
						{stateData.highlights?.map((h:string, i:number)=> <li key={i}>{h}</li>)}
					</ul>
					<h2 className="font-medium mt-6 mb-2">Food</h2>
					<div className="flex flex-wrap gap-2">
						{stateData.food?.map((f:string)=> <span key={f} className="bg-slate-100 rounded px-2 py-1 text-sm">{f}</span>)}
					</div>
				</div>
				<div>
					{stateData.map ? (
						<Map center={{ lat: stateData.map.lat, lng: stateData.map.lng }} zoom={6} height={280} />
					) : (
						<div className="h-64 rounded border grid place-items-center text-slate-500">Map Unavailable</div>
					)}
				</div>
			</div>
		</div>
	);
}
