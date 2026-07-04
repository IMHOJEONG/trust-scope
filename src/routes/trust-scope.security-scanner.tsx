import { createFileRoute } from "@tanstack/react-router";
import SecurityScannerScreen from "#/components/trust-scope/SecurityScannerScreen";

export const Route = createFileRoute("/trust-scope/security-scanner")({
	head: () => ({
		meta: [
			{
				title: "TrustScope Security Scanner",
			},
		],
	}),
	component: SecurityScannerScreen,
});
