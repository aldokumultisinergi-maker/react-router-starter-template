import logoDark from "./logo-dark.svg";
import logoLight from "./logo-light.svg";

export function Welcome({ message }: { message: string }) {
	const nameservers = message.split(/[\s,]+/).filter(Boolean);

	// kelompokkan NS per domain: ns1.aldoku.com -> aldoku.com
	const groups: Record<string, string[]> = {};
	for (const ns of nameservers) {
		const domain = ns.split(".").slice(1).join(".");
		(groups[domain] ||= []).push(ns);
	}

	return (
		<main className="flex items-center justify-center pt-16 pb-4">
			<div className="flex-1 flex flex-col items-center gap-16 min-h-0">
				<header className="flex flex-col items-center gap-9">
					<div className="w-[500px] max-w-[100vw] p-4">
						<img
							src={logoLight}
							alt="React Router"
							className="block w-full dark:hidden"
						/>
						<img
							src={logoDark}
							alt="React Router"
							className="hidden w-full dark:block"
						/>
					</div>
				</header>
				<div className="max-w-[360px] w-full space-y-6 px-4">
					<nav className="rounded-3xl border border-gray-200 p-6 dark:border-gray-700 space-y-5">
						<div className="space-y-2 text-center">
							<p className="text-lg font-semibold leading-6 text-gray-900 dark:text-gray-100">
								Informasi Nameserver
							</p>
							<p className="text-sm leading-5 text-gray-600 dark:text-gray-300">
								Domain di bawah ini diarahkan ke nameserver berikut. Gunakan
								data ini untuk mengecek atau mengatur DNS domain.
							</p>
						</div>

						{Object.entries(groups).map(([domain, list]) => (
							<div
								key={domain}
								className="rounded-2xl border border-gray-200 p-4 dark:border-gray-700 text-center"
							>
								<p className="font-semibold text-blue-700 dark:text-blue-500">
									{domain}
								</p>
								<ul className="mt-2 space-y-1">
									{list.map((ns) => (
										<li key={ns} className="font-mono text-sm leading-normal">
											{ns}
										</li>
									))}
								</ul>
							</div>
						))}

						<p className="text-center text-xs text-gray-500 dark:text-gray-400">
							&copy; {new Date().getFullYear()} PT ALDOKU MULTI SINERGI
						</p>
					</nav>
				</div>
			</div>
		</main>
	);
}
