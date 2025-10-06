import { GoogleMap, Marker, useLoadScript } from '@react-google-maps/api';

type LatLng = { lat: number; lng: number };

type MapProps = {
	center: LatLng;
	markers?: Array<{ position: LatLng; label?: string }>;
	height?: number;
	zoom?: number;
};

export default function Map({ center, markers = [], height = 300, zoom = 6 }: MapProps) {
	const { isLoaded } = useLoadScript({ googleMapsApiKey: import.meta.env.VITE_GOOGLE_MAPS_API_KEY });
	if (!isLoaded) return <div className="grid place-items-center h-64 text-slate-500">Loading map…</div>;
	return (
		<div style={{ height }}>
			<GoogleMap center={center} zoom={zoom} mapContainerStyle={{ width: '100%', height }}>
				{markers.map((m, i) => (
					<Marker key={i} position={m.position} label={m.label} />
				))}
			</GoogleMap>
		</div>
	);
}
