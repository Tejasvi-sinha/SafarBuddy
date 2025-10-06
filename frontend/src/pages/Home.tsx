import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

export default function Home() {
	const items = ['Kerala','Himachal Pradesh','Rajasthan','Goa'];
	return (
		<section>
			<div className="relative overflow-hidden bg-gradient-to-b from-sky/10 to-white dark:from-slate-800/40 dark:to-slate-900">
				<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 text-center">
					<motion.h1 initial={{opacity:0, y:10}} animate={{opacity:1, y:0}} transition={{duration:0.6}} className="font-title text-5xl sm:text-6xl mb-4">Your AI Travel Partner ✈️</motion.h1>
					<motion.p initial={{opacity:0}} animate={{opacity:1}} transition={{delay:0.2}} className="text-slate-600 dark:text-slate-300 max-w-2xl mx-auto mb-8">Plan stunning, personalized itineraries across India in seconds. Discover culture, food, and nature the smart way.</motion.p>
					<motion.div initial={{opacity:0}} animate={{opacity:1}} transition={{delay:0.35}}>
						<Link to="/plan" className="inline-flex items-center rounded-md bg-sunset text-white px-6 py-3 text-base shadow hover:opacity-90">Plan My Trip</Link>
					</motion.div>
				</div>
			</div>
			<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
				<h2 className="font-title text-2xl mb-4">Featured Destinations</h2>
				<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
					{items.map((n,i)=> (
						<motion.div initial={{opacity:0, y:10}} animate={{opacity:1, y:0}} transition={{delay:0.1*i}} key={n} className="border rounded-lg p-4 hover:shadow transition dark:border-slate-700 dark:bg-slate-800">
							<div className="h-32 bg-slate-100 rounded mb-3 dark:bg-slate-700" />
							<div className="font-medium">{n}</div>
						</motion.div>
					))}
				</div>
			</div>
		</section>
	);
}
