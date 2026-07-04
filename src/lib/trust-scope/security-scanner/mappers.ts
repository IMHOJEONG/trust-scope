import { securityScannerFixture } from "./fixtures";
import type {
	AuditLogEntry,
	ScannerFinding,
	ScannerMetric,
	SecurityScannerApiResponse,
	SecurityScannerScreenData,
	TrustScopeNavItem,
} from "./types";

function mapNavItem(
	item: Partial<TrustScopeNavItem> & Pick<TrustScopeNavItem, "id">,
	fallback?: TrustScopeNavItem,
): TrustScopeNavItem {
	return {
		id: item.id,
		label: item.label ?? fallback?.label ?? item.id,
		icon: item.icon ?? fallback?.icon ?? "scanner",
		active: item.active ?? fallback?.active,
	};
}

function mapMetric(
	metric: Partial<ScannerMetric> & Pick<ScannerMetric, "label">,
	fallback?: ScannerMetric,
): ScannerMetric {
	return {
		label: metric.label,
		value: metric.value ?? fallback?.value ?? "00",
		tone: metric.tone ?? fallback?.tone ?? "success",
	};
}

function mapFinding(
	finding: Partial<ScannerFinding> & Pick<ScannerFinding, "id" | "title">,
	fallback?: ScannerFinding,
): ScannerFinding {
	return {
		id: finding.id,
		title: finding.title,
		value: finding.value ?? fallback?.value ?? "-",
		description: finding.description ?? fallback?.description ?? "",
		tone: finding.tone ?? fallback?.tone ?? "neutral",
		flagged: finding.flagged ?? fallback?.flagged,
	};
}

function mapAuditEntry(
	entry: Partial<AuditLogEntry> & Pick<AuditLogEntry, "id" | "title">,
	fallback?: AuditLogEntry,
): AuditLogEntry {
	return {
		id: entry.id,
		severity: entry.severity ?? fallback?.severity ?? "info",
		time: entry.time ?? fallback?.time ?? "--:--:--",
		title: entry.title,
		description: entry.description ?? fallback?.description ?? "",
		tags: entry.tags ?? fallback?.tags ?? [],
	};
}

export function mapSecurityScannerApiResponse(
	response: SecurityScannerApiResponse,
	base: SecurityScannerScreenData = securityScannerFixture,
): SecurityScannerScreenData {
	return {
		brand: {
			name: response.brand?.name ?? base.brand.name,
			tagline: response.brand?.tagline ?? base.brand.tagline,
		},
		address: response.address ?? base.address,
		target: {
			host: response.target?.host ?? base.target.host,
			ip: response.target?.ip ?? base.target.ip,
		},
		navItems: response.navItems
			? response.navItems.map((item) =>
					mapNavItem(
						item,
						base.navItems.find((candidate) => candidate.id === item.id),
					),
				)
			: base.navItems,
		tabs: response.tabs ?? base.tabs,
		activeTab: response.activeTab ?? base.activeTab,
		metrics: response.metrics
			? response.metrics.map((metric) =>
					mapMetric(
						metric,
						base.metrics.find((candidate) => candidate.label === metric.label),
					),
				)
			: base.metrics,
		findings: response.findings
			? response.findings.map((finding) =>
					mapFinding(
						finding,
						base.findings.find((candidate) => candidate.id === finding.id),
					),
				)
			: base.findings,
		rawHeaders: response.rawHeaders ?? base.rawHeaders,
		auditEntries: response.auditEntries
			? response.auditEntries.map((entry) =>
					mapAuditEntry(
						entry,
						base.auditEntries.find((candidate) => candidate.id === entry.id),
					),
				)
			: base.auditEntries,
	};
}
