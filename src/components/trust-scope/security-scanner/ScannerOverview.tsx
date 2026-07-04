import type { SecurityScannerScreenData } from "#/lib/trust-scope/security-scanner";
import MetricCard from "./MetricCard";

export default function ScannerOverview({
	data,
}: {
	data: Pick<SecurityScannerScreenData, "metrics" | "target">;
}) {
	return (
		<div className="rounded-2xl border border-[rgba(120,140,150,0.2)] bg-[rgba(23,31,51,0.72)] px-6 py-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.02)]">
			<div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
				<div>
					<h2 className="text-[28px] font-semibold tracking-[-0.03em] text-[#eef7ff]">
						Scanner Overview
					</h2>
					<p className="mt-2 text-[18px] text-[#b6c0d4]">
						Targeting: {data.target.host}
					</p>
					<p className="text-[18px] text-[#8d98af]">({data.target.ip})</p>
				</div>

				<div className="grid gap-4 sm:grid-cols-2">
					{data.metrics.map((metric) => (
						<MetricCard key={metric.label} metric={metric} />
					))}
				</div>
			</div>
		</div>
	);
}
