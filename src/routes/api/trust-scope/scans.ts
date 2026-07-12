import { createFileRoute } from "@tanstack/react-router";
import type { SecurityScannerScanRequest } from "#/lib/trust-scope/security-scanner";
import { requestScannerBackendScan } from "#/lib/trust-scope/security-scanner/backend";

export const Route = createFileRoute("/api/trust-scope/scans")({
	server: {
		handlers: {
			POST: async ({ request }) => {
				try {
					const payload = (await request
						.json()
						.catch(() => null)) as Partial<SecurityScannerScanRequest> | null;
					const url = payload?.url?.trim();

					if (!url) {
						return new Response(
							JSON.stringify({
								error: "A scan URL is required.",
							}),
							{
								status: 400,
								headers: {
									"Content-Type": "application/json",
								},
							},
						);
					}

					const result = await requestScannerBackendScan(
						{ url },
						request.signal,
					);

					return new Response(JSON.stringify(result), {
						status: 200,
						headers: {
							"Content-Type": "application/json",
						},
					});
				} catch (error) {
					const message =
						error instanceof Error
							? error.message
							: "Failed to proxy the scanner backend request.";
					const status = message.toLowerCase().includes("unauthorized")
						? 401
						: 502;

					return new Response(
						JSON.stringify({
							error: message,
						}),
						{
							status,
							headers: {
								"Content-Type": "application/json",
							},
						},
					);
				}
			},
		},
	},
});
