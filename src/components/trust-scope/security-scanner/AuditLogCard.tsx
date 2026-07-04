import type { AuditLogEntry } from "#/lib/trust-scope/security-scanner";
import { severityClassMap } from "./security-scanner.config";

export default function AuditLogCard({ entry }: { entry: AuditLogEntry }) {
	return (
		<article className="rounded-sm border border-[rgba(104,130,137,0.38)] bg-[rgba(23,31,51,0.46)] px-4 py-4">
			<div className="flex items-start justify-between gap-4">
				<p
					className={`font-sans text-[13px] font-semibold uppercase tracking-[0.04em] ${severityClassMap[entry.severity]}`}
				>
					Severity: {entry.severity}
				</p>
				<p className="font-mono text-[12px] text-[#7f8ba4]">{entry.time}</p>
			</div>
			<p className="mt-4 text-[16px] leading-8 text-[#d8e3f6]">
				{entry.title} {entry.description}
			</p>
			<div className="mt-4 flex flex-wrap gap-2">
				{entry.tags.map((tag) => (
					<span
						key={tag}
						className="rounded-sm border border-[rgba(104,130,137,0.46)] px-3 py-1.5 font-sans text-[12px] text-[#bdc8dc]"
					>
						{tag}
					</span>
				))}
			</div>
		</article>
	);
}
