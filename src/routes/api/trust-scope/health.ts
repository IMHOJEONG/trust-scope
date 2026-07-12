import { createFileRoute } from "@tanstack/react-router";
import { requestScannerBackendHealth } from "#/lib/trust-scope/security-scanner/backend";

export const Route = createFileRoute("/api/trust-scope/health")({
	server: {
		handlers: {
			GET: async ({ request }) => {
				try {
					const health = await requestScannerBackendHealth(request.signal);

					return new Response(JSON.stringify(health), {
						status: 200,
						headers: {
							"Content-Type": "application/json",
						},
					});
				} catch (error) {
					return new Response(
						JSON.stringify({
							error:
								error instanceof Error
									? error.message
									: "Failed to reach scanner backend health endpoint.",
						}),
						{
							status: 502,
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
