import type {
	SecurityScannerApiResponse,
	SecurityScannerHealthResponse,
	SecurityScannerScanRequest,
} from "./types";

const DEFAULT_BACKEND_BASE_URL =
	"https://trust-scope-backend-production.up.railway.app";

function trimTrailingSlash(value: string) {
	return value.replace(/\/+$/, "");
}

function getBackendBaseUrl() {
	return trimTrailingSlash(
		process.env.TRUST_SCOPE_BACKEND_URL ?? DEFAULT_BACKEND_BASE_URL,
	);
}

function getBackendApiToken() {
	const token = process.env.TRUST_SCOPE_BACKEND_API_TOKEN;

	if (!token) {
		throw new Error(
			"TRUST_SCOPE_BACKEND_API_TOKEN is missing. Set it in the frontend server environment before calling scan routes.",
		);
	}

	return token;
}

export async function requestScannerBackendHealth(
	signal?: AbortSignal,
): Promise<SecurityScannerHealthResponse> {
	const response = await fetch(`${getBackendBaseUrl()}/health`, {
		method: "GET",
		headers: {
			Accept: "application/json",
		},
		cache: "no-store",
		signal,
	});

	if (!response.ok) {
		throw new Error(
			`Scanner backend health check failed with status ${response.status}.`,
		);
	}

	return (await response.json()) as SecurityScannerHealthResponse;
}

export async function requestScannerBackendScan(
	payload: SecurityScannerScanRequest,
	signal?: AbortSignal,
): Promise<SecurityScannerApiResponse> {
	const response = await fetch(`${getBackendBaseUrl()}/api/v1/scans`, {
		method: "POST",
		headers: {
			Accept: "application/json",
			Authorization: `Bearer ${getBackendApiToken()}`,
			"Content-Type": "application/json",
		},
		body: JSON.stringify(payload),
		cache: "no-store",
		signal,
	});

	const body = (await response.json().catch(() => null)) as
		| SecurityScannerApiResponse
		| { error?: string }
		| null;

	if (!response.ok) {
		const message =
			body && "error" in body && typeof body.error === "string"
				? body.error
				: `Scanner backend request failed with status ${response.status}.`;

		throw new Error(message);
	}

	return body as SecurityScannerApiResponse;
}
