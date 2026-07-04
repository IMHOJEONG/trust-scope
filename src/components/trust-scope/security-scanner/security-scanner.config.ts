import {
	Bot,
	Clock3,
	FileBadge2,
	Fingerprint,
	KeyRound,
	ScanSearch,
} from "lucide-react";
import type {
	AuditLogEntry,
	ScannerFinding,
	ScannerMetric,
	TrustScopeNavIcon,
} from "#/lib/trust-scope/security-scanner";

export const navIconMap: Record<TrustScopeNavIcon, typeof FileBadge2> = {
	jwt: FileBadge2,
	oauth: KeyRound,
	oidc: Fingerprint,
	scanner: ScanSearch,
	review: Bot,
	history: Clock3,
};

export const metricToneClassMap: Record<ScannerMetric["tone"], string> = {
	critical:
		"border-[#784250] bg-[rgba(64,24,39,0.85)] text-[#ffb4ab] shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]",
	success:
		"border-[#295f58] bg-[rgba(16,54,58,0.84)] text-[#57f2c2] shadow-[inset_0_1px_0_rgba(255,255,255,0.03)]",
};

export const findingToneClassMap: Record<ScannerFinding["tone"], string> = {
	critical: "text-[#57f2c2]",
	warning: "text-[#57f2c2]",
	neutral: "text-[var(--foreground)]",
};

export const severityClassMap: Record<AuditLogEntry["severity"], string> = {
	critical: "text-[#ffb4ab]",
	warning: "text-[#ffbf6e]",
	info: "text-[#49efbf]",
	high: "text-[#ff8b97]",
};
