import { FileText, ShieldCheck } from "lucide-react";
import type { SecurityScannerScreenData } from "#/lib/trust-scope/security-scanner";
import AuditLogCard from "./AuditLogCard";

export default function ScannerAuditPanel({
	data,
}: {
	data: Pick<SecurityScannerScreenData, "auditEntries">;
}) {
	return (
		<aside className="min-w-0 rounded-2xl border border-[#4fddb0] bg-[rgba(17,27,48,0.78)] px-6 py-6 shadow-[inset_0_0_0_1px_rgba(78,222,163,0.15)]">
			<div className="flex items-center gap-3 text-[#eef7ff]">
				<ShieldCheck className="h-6 w-6 text-[#4edea3]" />
				<h2 className="text-[24px] font-semibold tracking-[-0.03em]">
					AI Auditor Log
				</h2>
			</div>

			<div className="mt-6 space-y-6">
				{data.auditEntries.map((entry) => (
					<AuditLogCard key={entry.id} entry={entry} />
				))}
			</div>

			<button
				type="button"
				className="mt-10 inline-flex w-full items-center justify-center gap-3 rounded-sm border border-[#3bcf9f] bg-[rgba(21,48,51,0.6)] px-5 py-4 font-mono text-[18px] text-[#57f2c2] transition hover:bg-[rgba(21,64,61,0.78)]"
			>
				<FileText className="h-5 w-5" />
				Generate PDF Report
			</button>
		</aside>
	);
}
