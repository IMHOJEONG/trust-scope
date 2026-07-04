import { securityScannerFixture } from "#/lib/trust-scope/security-scanner";
import ScannerAuditPanel from "./ScannerAuditPanel";
import ScannerOverview from "./ScannerOverview";
import ScannerProductFooter from "./ScannerProductFooter";
import ScannerResultsPanel from "./ScannerResultsPanel";
import ScannerTopbar from "./ScannerTopbar";
import TrustScopeSidebar from "./TrustScopeSidebar";

export default function SecurityScannerScreen() {
	const data = securityScannerFixture;

	return (
		<div className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(0,220,229,0.08),_transparent_22%),linear-gradient(180deg,_#0a1222_0%,_#0a1222_100%)] text-[var(--foreground)]">
			<div className="grid min-h-screen lg:grid-cols-[280px_minmax(0,1fr)]">
				<TrustScopeSidebar data={data} />

				<div className="flex min-w-0 flex-col">
					<ScannerTopbar data={data} />

					<main className="flex-1 px-4 py-6 sm:px-6 lg:px-8">
						<div className="grid gap-6 xl:grid-cols-[minmax(0,1.9fr)_400px]">
							<section className="min-w-0 space-y-6">
								<ScannerOverview data={data} />
								<ScannerResultsPanel data={data} />
							</section>

							<ScannerAuditPanel data={data} />
						</div>
					</main>

					<ScannerProductFooter />
				</div>
			</div>
		</div>
	);
}
