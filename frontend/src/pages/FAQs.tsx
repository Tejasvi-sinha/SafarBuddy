export default function FAQs() {
	return (
		<div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
			<h1 className="font-title text-3xl mb-4">FAQs</h1>
			<div className="space-y-4">
				<div>
					<div className="font-medium">How does the AI planner work?</div>
					<p className="text-slate-700">It uses NLP to understand your preferences and generates a day-wise itinerary, attractions, and travel tips.</p>
				</div>
				<div>
					<div className="font-medium">Is the cost estimate accurate?</div>
					<p className="text-slate-700">It provides ballpark estimates for planning; actual prices may vary.</p>
				</div>
			</div>
		</div>
	);
}
