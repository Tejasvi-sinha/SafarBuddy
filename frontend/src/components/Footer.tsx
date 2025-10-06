import { Link } from 'react-router-dom';

export default function Footer() {
	return (
		<footer className="border-t border-slate-200 bg-white">
			<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 grid gap-6 md:grid-cols-3 text-sm text-slate-600">
				<div>
					<div className="font-title text-xl mb-2">Safar<span className="text-sunset">Buddy</span></div>
					<p>Your AI Travel Partner ✈️</p>
				</div>
				<nav className="grid grid-cols-2 gap-2">
					<Link to="/destinations" className="hover:text-sky">Destinations</Link>
					<Link to="/discover-india" className="hover:text-sky">Discover India</Link>
					<Link to="/faqs" className="hover:text-sky">FAQs</Link>
					<Link to="/about" className="hover:text-sky">About</Link>
					<Link to="/contact" className="hover:text-sky">Contact</Link>
				</nav>
				<div className="text-right">© {new Date().getFullYear()} SafarBuddy</div>
			</div>
		</footer>
	);
}
