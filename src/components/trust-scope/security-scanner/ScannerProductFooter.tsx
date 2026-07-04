export default function ScannerProductFooter() {
	return (
		<footer className="border-t border-[rgba(120,140,150,0.18)] px-4 py-5 font-mono text-[12px] text-[#8190a9] sm:px-6 lg:px-8">
			<div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
				<p className="m-0">© 2024 TrustScope Security. All rights reserved.</p>
				<div className="flex flex-wrap gap-6">
					<span>OWASP Top 10</span>
					<span>NIST Framework</span>
					<span>API Docs</span>
					<span>Feedback</span>
				</div>
			</div>
		</footer>
	);
}
