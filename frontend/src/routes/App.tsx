import { Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import Home from '../pages/Home';
import Planner from '../pages/Planner';
import Destinations from '../pages/Destinations';
import DiscoverIndia from '../pages/DiscoverIndia';
import About from '../pages/About';
import Contact from '../pages/Contact';
import FAQs from '../pages/FAQs';
import StateDetail from '../pages/StateDetail';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

function Page({ children }: { children: React.ReactNode }) {
	return (
		<motion.div initial={{opacity:0, y:8}} animate={{opacity:1, y:0}} exit={{opacity:0, y:-8}} transition={{duration:0.2}}>
			{children}
		</motion.div>
	);
}

export default function App() {
	const location = useLocation();
	return (
		<div className="min-h-screen flex flex-col bg-white text-slate-900 dark:bg-slate-900 dark:text-slate-100">
			<Navbar />
			<main className="flex-1">
				<AnimatePresence mode="wait">
					<Routes location={location} key={location.pathname}>
						<Route path="/" element={<Page><Home /></Page>} />
						<Route path="/plan" element={<Page><Planner /></Page>} />
						<Route path="/destinations" element={<Page><Destinations /></Page>} />
						<Route path="/discover-india" element={<Page><DiscoverIndia /></Page>} />
						<Route path="/about" element={<Page><About /></Page>} />
						<Route path="/contact" element={<Page><Contact /></Page>} />
						<Route path="/faqs" element={<Page><FAQs /></Page>} />
						<Route path="/states/:stateSlug" element={<Page><StateDetail /></Page>} />
					</Routes>
				</AnimatePresence>
			</main>
			<Footer />
		</div>
	);
}
