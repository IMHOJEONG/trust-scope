import { ShieldAlert } from "lucide-react";
import type { ScannerFinding } from "#/lib/trust-scope/security-scanner";
import { findingToneClassMap } from "./security-scanner.config";

export default function FindingCard({ finding }: { finding: ScannerFinding }) {
	return (
		<article className="rounded-sm border border-[rgba(104,130,137,0.42)] bg-[rgba(6,14,32,0.78)] px-5 py-5">
			<div className="flex items-start justify-between gap-3">
				<h3
					className={`font-mono text-[15px] font-semibold tracking-[0.08em] ${findingToneClassMap[finding.tone]}`}
				>
					{finding.title}
				</h3>
				{finding.flagged ? (
					<ShieldAlert className="h-7 w-7 flex-none text-[#ffb4ab]" />
				) : null}
			</div>
			<p className="mt-6 font-mono text-[16px] text-[#f0b4ad]">
				{finding.value}
			</p>
			<p className="mt-6 max-w-[32ch] font-mono text-[14px] leading-9 text-[#b8c4db]">
				{finding.description}
			</p>
		</article>
	);
}
