import { createFileRoute } from "@tanstack/react-router";
import SecurityScannerScreen from "#/components/trust-scope/SecurityScannerScreen";

export const Route = createFileRoute("/")({
	head: () => ({
		meta: [
			{
				title: "TrustScope Security Scanner",
			},
		],
	}),
	component: SecurityScannerScreen,
});
