import type { SecurityScannerScreenData } from "./types";

export const securityScannerFixture: SecurityScannerScreenData = {
	brand: {
		name: "TrustScope",
		tagline: "Clinical Cyber-Intelligence",
	},
	address: "https://api.production-scope.io",
	target: {
		host: "api.production-scope.io",
		ip: "192.168.1.104",
	},
	navItems: [
		{ id: "jwt-debugger", label: "JWT Debugger", icon: "jwt" },
		{ id: "oauth-flow", label: "OAuth Flow", icon: "oauth" },
		{ id: "oidc-inspector", label: "OIDC Inspector", icon: "oidc" },
		{
			id: "security-scanner",
			label: "Security Scanner",
			icon: "scanner",
			active: true,
		},
		{ id: "ai-code-review", label: "AI Code Review", icon: "review" },
		{ id: "history", label: "History", icon: "history" },
	],
	tabs: ["CORS Scan", "Security Headers", "TLS/SSL"],
	activeTab: "CORS Scan",
	metrics: [
		{ label: "High Risks", value: "03", tone: "critical" },
		{ label: "Checks Passed", value: "18", tone: "success" },
	],
	findings: [
		{
			id: "allow-origin",
			title: "ACCESS-CONTROL-ALLOW-ORIGIN",
			value: "* (Wildcard)",
			description:
				"Vulnerability detected: Wildcard origins allow any domain to access resources, increasing CSRF risk.",
			tone: "critical",
			flagged: true,
		},
		{
			id: "allow-credentials",
			title: "ACCESS-CONTROL-ALLOW-CREDENTIALS",
			value: "true",
			description:
				"Warning: Combining allow-credentials with wildcard origin is prohibited by most browsers.",
			tone: "warning",
		},
	],
	rawHeaders: [
		"HTTP/1.1 200 OK",
		"Date: Mon, 24 May 2024 10:12:44 GMT",
		"Content-Type: application/json",
		"Access-Control-Allow-Origin: *",
		"Access-Control-Allow-Methods: GET, POST, OPTIONS",
		"Access-Control-Allow-Headers: DNT,User-Agent,X-Requested-With,If-Modified-Since,Cache-Control,Content-Type,Range",
		"Access-Control-Expose-Headers: Content-Length,Content-Range",
	],
	auditEntries: [
		{
			id: "cors-critical",
			severity: "critical",
			time: "14:22:01",
			title: "CORS Wildcard Policy detected",
			description:
				"on dynamic endpoint. Potential for unauthenticated data exfiltration.",
			tags: ["CORS", "CSRF Risk"],
		},
		{
			id: "hsts-warning",
			severity: "warning",
			time: "14:22:05",
			title: "HSTS policy lacks",
			description:
				"'includeSubDomains' directive. Man-in-the-middle possible on sub-assets.",
			tags: ["Headers"],
		},
		{
			id: "tls-info",
			severity: "info",
			time: "14:22:12",
			title: "TLS 1.3 Handshake completed",
			description: "successfully. Perfect Forward Secrecy enabled.",
			tags: ["SSL/TLS"],
		},
		{
			id: "csp-high",
			severity: "high",
			time: "14:22:15",
			title: "CSP Missing. Site is vulnerable",
			description: "to Cross-Site Scripting (XSS) and code injection.",
			tags: ["Injection", "Policy"],
		},
	],
};
