export default function Contact() {
	return (
		<div className="max-w-md mx-auto px-4 sm:px-6 lg:px-8 py-8">
			<h1 className="font-title text-3xl mb-4">Contact</h1>
			<form className="grid gap-3">
				<input className="border rounded px-3 py-2" placeholder="Name" />
				<input className="border rounded px-3 py-2" placeholder="Email" />
				<textarea className="border rounded px-3 py-2" rows={5} placeholder="Message" />
				<button className="rounded-md bg-sky text-white px-4 py-2">Send</button>
			</form>
		</div>
	);
}
