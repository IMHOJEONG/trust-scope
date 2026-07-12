export type TrustScopeNavIcon =
	| "jwt"
	| "oauth"
	| "oidc"
	| "scanner"
	| "review"
	| "history";

export type TrustScopeNavItem = {
	id: string;
	label: string;
	icon: TrustScopeNavIcon;
	active?: boolean;
};

export type ScannerMetricTone = "critical" | "success";

export type ScannerMetric = {
	label: string;
	value: string;
	tone: ScannerMetricTone;
};

export type ScannerFindingTone = "critical" | "warning" | "neutral";

export type ScannerFinding = {
	id: string;
	title: string;
	value: string;
	description: string;
	tone: ScannerFindingTone;
	flagged?: boolean;
};

export type AuditSeverity = "critical" | "warning" | "info" | "high";

export type AuditLogEntry = {
	id: string;
	severity: AuditSeverity;
	time: string;
	title: string;
	description: string;
	tags: string[];
};

export type SecurityScannerScreenData = {
	brand: {
		name: string;
		tagline: string;
	};
	address: string;
	target: {
		host: string;
		ip: string;
	};
	navItems: TrustScopeNavItem[];
	tabs: string[];
	activeTab: string;
	metrics: ScannerMetric[];
	findings: ScannerFinding[];
	rawHeaders: string[];
	auditEntries: AuditLogEntry[];
};

export type SecurityScannerScanRequest = {
	url: string;
};

export type SecurityScannerHealthResponse = {
	service: string;
	status: string;
};

export type SecurityScannerApiResponse = {
	brand?: SecurityScannerScreenData["brand"];
	address?: string;
	target?: Partial<SecurityScannerScreenData["target"]>;
	navItems?: Array<Partial<TrustScopeNavItem> & Pick<TrustScopeNavItem, "id">>;
	tabs?: string[];
	activeTab?: string;
	metrics?: Array<Partial<ScannerMetric> & Pick<ScannerMetric, "label">>;
	findings?: Array<
		Partial<ScannerFinding> & Pick<ScannerFinding, "id" | "title">
	>;
	rawHeaders?: string[];
	auditEntries?: Array<
		Partial<AuditLogEntry> & Pick<AuditLogEntry, "id" | "title">
	>;
};
