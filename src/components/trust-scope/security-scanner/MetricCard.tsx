import type { ScannerMetric } from "#/lib/trust-scope/security-scanner";
import { metricToneClassMap } from "./security-scanner.config";

export default function MetricCard({ metric }: { metric: ScannerMetric }) {
	return (
		<div
			className={`min-w-[140px] rounded-md border px-6 py-5 text-center ${metricToneClassMap[metric.tone]}`}
		>
			<p className="font-mono text-[14px] font-semibold tracking-[0.12em]">
				{metric.label.split(" ").map((word) => (
					<span key={word} className="block">
						{word}
					</span>
				))}
			</p>
			<p className="mt-3 text-[26px] font-semibold">{metric.value}</p>
		</div>
	);
}
