import type { SecurityScannerScreenData } from "#/lib/trust-scope/security-scanner";
import TrustScopeNavLink from "./TrustScopeNavLink";

export default function TrustScopeSidebar({
	data,
	onStartScan,
	isScanning,
}: {
	data: SecurityScannerScreenData;
	onStartScan: () => void;
	isScanning: boolean;
}) {
	return (
		<aside className="border-b border-[rgba(120,140,150,0.22)] bg-[rgba(17,27,48,0.92)] px-5 py-8 lg:border-b-0 lg:border-r lg:px-6">
			<div className="flex h-full flex-col gap-8">
				<div>
					<h1 className="text-[30px] font-semibold tracking-[-0.03em] text-[#eef7ff]">
						{data.brand.name}
					</h1>
					<p className="mt-1 text-[13px] text-[#93a1bc]">
						{data.brand.tagline}
					</p>
				</div>

				<nav className="space-y-2.5">
					{data.navItems.map((item) => (
						<TrustScopeNavLink key={item.id} item={item} />
					))}
				</nav>

				<div className="mt-auto">
					<button
						type="button"
						onClick={onStartScan}
						disabled={isScanning}
						className="inline-flex w-full items-center justify-center gap-3 rounded-md border border-[#4fddb0] bg-[linear-gradient(180deg,#51e4b6,#4ad1a6)] px-4 py-4 text-left text-[18px] font-semibold text-[#032f28] shadow-[0_10px_24px_rgba(78,222,163,0.22)] transition hover:brightness-105"
					>
						<span className="text-[24px] leading-none">+</span>
						{isScanning ? "Scanning..." : "Start New Scan"}
					</button>
				</div>
			</div>
		</aside>
	);
}
