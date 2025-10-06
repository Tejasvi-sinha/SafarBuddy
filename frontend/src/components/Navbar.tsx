import { Link, NavLink } from 'react-router-dom';
import { useEffect, useState } from 'react';

export default function Navbar() {
	const [dark, setDark] = useState(false);
	useEffect(()=> {
		document.documentElement.classList.toggle('dark', dark);
	}, [dark]);

	return (
		<header className="sticky top-0 z-40 bg-white/80 backdrop-blur border-b border-slate-200 dark:bg-slate-900/80 dark:border-slate-800">
			<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
				<Link to="/" className="font-title text-2xl">Safar<span className="text-sunset">Buddy</span></Link>
				<nav className="hidden md:flex items-center gap-6 text-sm">
					<NavLink to="/" className={({isActive})=> isActive ? 'text-sky font-medium' : 'text-slate-700 hover:text-sky dark:text-slate-300'}>Home</NavLink>
					<NavLink to="/plan" className={({isActive})=> isActive ? 'text-sky font-medium' : 'text-slate-700 hover:text-sky dark:text-slate-300'}>Plan Trip</NavLink>
					<NavLink to="/destinations" className={({isActive})=> isActive ? 'text-sky font-medium' : 'text-slate-700 hover:text-sky dark:text-slate-300'}>Destinations</NavLink>
					<NavLink to="/discover-india" className={({isActive})=> isActive ? 'text-sky font-medium' : 'text-slate-700 hover:text-sky dark:text-slate-300'}>Discover India</NavLink>
					<NavLink to="/about" className={({isActive})=> isActive ? 'text-sky font-medium' : 'text-slate-700 hover:text-sky dark:text-slate-300'}>About</NavLink>
					<NavLink to="/contact" className={({isActive})=> isActive ? 'text-sky font-medium' : 'text-slate-700 hover:text-sky dark:text-slate-300'}>Contact</NavLink>
				</nav>
				<div className="flex items-center gap-3">
					<button onClick={()=> setDark(v=> !v)} className="rounded-md border px-2 py-1 text-xs hover:bg-slate-50 dark:border-slate-700 dark:hover:bg-slate-800">{dark ? 'Light' : 'Dark'}</button>
					<Link to="/plan" className="inline-flex items-center rounded-md bg-sky text-white px-3 py-2 text-sm shadow hover:bg-sky-dark">Plan My Trip</Link>
				</div>
			</div>
		</header>
	);
}
