import logoLight from "./logo-light.svg";

const domains = [
	{
		domain: "aldoku.com",
		nameservers: ["ns1.aldoku.id", "ns2.aldoku.id"],
	},
	{
		domain: "aldoku.id",
		nameservers: ["ns1.aldoku.com", "ns2.aldoku.com"],
	},
];

// `message` masih diterima supaya home.tsx tidak error, tapi tidak dipakai lagi
export function Welcome(_props: { message?: string }) {
	return (
		<div className="min-h-screen bg-white text-black">
			<main className="flex items-center justify-center pt-8 pb-6">
				<div className="flex-1 flex flex-col items-center gap-6 min-h-0">
					<header className="flex flex-col items-center gap-2">
						<img
							src="https://aldoku.id/l1.webp"
							alt="PT Aldoku Multi Sinergi"
							className="h-16 w-auto object-contain"
						/>
						<div className="w-[320px] max-w-[100vw] p-4">
							<img
								src={logoLight}
								alt="React Router"
								className="block w-full"
							/>
						</div>
					</header>
					<div className="max-w-[760px] w-full px-4">
						<nav className="rounded-3xl border border-gray-200 bg-white p-6 space-y-5">
							<div className="space-y-2 text-center">
								<p className="text-lg font-semibold leading-6 text-black">
									NAME SERVER PT. ALDOKU MULTI SINERGI
								</p>
								<p className="text-sm leading-5 text-black">
									Berikut nameserver (NS) yang saat ini digunakan oleh
									masing-masing domain.
								</p>
							</div>

							<div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
								{domains.map(({ domain, nameservers }) => (
									<div
										key={domain}
										className="rounded-2xl border border-gray-200 p-4 text-center"
									>
										<a
											href={`https://${domain}`}
											target="_blank"
											rel="noreferrer"
											className="font-semibold text-blue-700 hover:underline"
										>
											{domain}
										</a>
										<p className="text-xs text-black">
											mengarah ke nameserver:
										</p>
										<ul className="mt-2 space-y-1">
											{nameservers.map((ns) => (
												<li
													key={ns}
													className="font-mono text-sm leading-normal text-black"
												>
													{ns}
												</li>
											))}
										</ul>
									</div>
								))}
							</div>

							<p className="text-center text-xs text-black">
								&copy; {new Date().getFullYear()} PT ALDOKU MULTI SINERGI
							</p>
						</nav>
					</div>
				</div>
			</main>
		</div>
	);
}
