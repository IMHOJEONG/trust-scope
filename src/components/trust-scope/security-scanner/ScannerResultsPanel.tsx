import type { SecurityScannerScreenData } from "#/lib/trust-scope/security-scanner";
import FindingCard from "./FindingCard";

export default function ScannerResultsPanel({
	data,
}: {
	data: Pick<
		SecurityScannerScreenData,
		"activeTab" | "findings" | "rawHeaders" | "tabs"
	>;
}) {
	return (
		<div className="overflow-hidden rounded-2xl border border-[rgba(120,140,150,0.2)] bg-[rgba(17,26,45,0.74)]">
			<div className="flex flex-wrap gap-6 border-b border-[rgba(120,140,150,0.22)] px-6 pt-6">
				{data.tabs.map((tab) => {
					const isActive = tab === data.activeTab;

					return (
						<button
							key={tab}
							type="button"
							className={`relative pb-4 font-mono text-[16px] transition ${isActive ? "text-[#edf6ff]" : "text-[#9ca7bc]"}`}
						>
							{tab}
							{isActive ? (
								<span className="absolute inset-x-0 bottom-[-1px] h-[3px] rounded-full bg-[linear-gradient(90deg,#4edea3,#00f5ff)] shadow-[0_0_14px_rgba(78,222,163,0.55)]" />
							) : null}
						</button>
					);
				})}
			</div>

			<div className="space-y-6 px-6 py-8">
				<div className="grid gap-5 lg:grid-cols-2">
					{data.findings.map((finding) => (
						<FindingCard key={finding.id} finding={finding} />
					))}
				</div>

				<section className="rounded-sm border border-[rgba(104,130,137,0.42)] bg-[rgba(6,14,32,0.78)] px-5 py-5">
					<h3 className="font-mono text-[15px] font-semibold tracking-[0.08em] text-[#53e5b4]">
						RAW HEADER ANALYSIS
					</h3>
					<pre className="mt-4 overflow-x-auto whitespace-pre-wrap font-mono text-[14px] leading-8 text-[#b8c4db]">
						{data.rawHeaders.join("\n")}
					</pre>
				</section>
			</div>
		</div>
	);
}
