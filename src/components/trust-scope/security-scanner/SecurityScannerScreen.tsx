import { useEffect, useState } from "react";
import {
	mapSecurityScannerApiResponse,
	type SecurityScannerApiResponse,
	type SecurityScannerHealthResponse,
	securityScannerFixture,
} from "#/lib/trust-scope/security-scanner";
import ScannerAuditPanel from "./ScannerAuditPanel";
import ScannerOverview from "./ScannerOverview";
import ScannerProductFooter from "./ScannerProductFooter";
import ScannerResultsPanel from "./ScannerResultsPanel";
import ScannerTopbar from "./ScannerTopbar";
import TrustScopeSidebar from "./TrustScopeSidebar";

type BackendStatus = "checking" | "online" | "offline";

async function readJsonSafely<T>(response: Response): Promise<T | null> {
	return (await response.json().catch(() => null)) as T | null;
}

export default function SecurityScannerScreen() {
	const [data, setData] = useState(securityScannerFixture);
	const [address, setAddress] = useState(securityScannerFixture.address);
	const [isScanning, setIsScanning] = useState(false);
	const [backendStatus, setBackendStatus] = useState<BackendStatus>("checking");
	const [errorMessage, setErrorMessage] = useState<string | null>(null);
	const [hasLiveScanResult, setHasLiveScanResult] = useState(false);

	useEffect(() => {
		let isMounted = true;

		const checkBackendHealth = async () => {
			try {
				const response = await fetch("/api/trust-scope/health", {
					method: "GET",
					headers: {
						Accept: "application/json",
					},
				});
				const payload = await readJsonSafely<
					SecurityScannerHealthResponse & {
						error?: string;
					}
				>(response);

				if (!isMounted) {
					return;
				}

				if (!response.ok || payload?.status !== "ok") {
					setBackendStatus("offline");
					return;
				}

				setBackendStatus("online");
			} catch {
				if (isMounted) {
					setBackendStatus("offline");
				}
			}
		};

		void checkBackendHealth();

		return () => {
			isMounted = false;
		};
	}, []);

	const statusMessage =
		backendStatus === "checking"
			? "Checking the Railway scanner backend connection."
			: backendStatus === "online"
				? hasLiveScanResult
					? "Live scan data is loaded from the TrustScope backend."
					: "Backend connected. Run a scan to replace the fixture data."
				: "Backend unavailable. Showing fixture data until the connection is restored.";

	const handleScan = async () => {
		const nextAddress = address.trim();

		if (!nextAddress) {
			setErrorMessage("Enter a target URL before running a scan.");
			return;
		}

		setIsScanning(true);
		setErrorMessage(null);

		try {
			const response = await fetch("/api/trust-scope/scans", {
				method: "POST",
				headers: {
					"Content-Type": "application/json",
				},
				body: JSON.stringify({
					url: nextAddress,
				}),
			});
			const payload = await readJsonSafely<
				SecurityScannerApiResponse & {
					error?: string;
				}
			>(response);

			if (!response.ok || !payload) {
				const message =
					payload && "error" in payload && typeof payload.error === "string"
						? payload.error
						: "The scanner request failed before a valid response was returned.";

				setBackendStatus("online");
				throw new Error(message);
			}

			setData(mapSecurityScannerApiResponse(payload, securityScannerFixture));
			setAddress(payload.address ?? nextAddress);
			setBackendStatus("online");
			setHasLiveScanResult(true);
		} catch (error) {
			setErrorMessage(
				error instanceof Error
					? error.message
					: "An unexpected scanner error occurred.",
			);

			if (error instanceof TypeError) {
				setBackendStatus("offline");
			}
		} finally {
			setIsScanning(false);
		}
	};

	return (
		<div className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(0,220,229,0.08),_transparent_22%),linear-gradient(180deg,_#0a1222_0%,_#0a1222_100%)] text-[var(--foreground)]">
			<div className="grid min-h-screen lg:grid-cols-[280px_minmax(0,1fr)]">
				<TrustScopeSidebar
					data={data}
					onStartScan={handleScan}
					isScanning={isScanning}
				/>

				<div className="flex min-w-0 flex-col">
					<ScannerTopbar
						address={address}
						onAddressChange={setAddress}
						onSubmit={handleScan}
						isScanning={isScanning}
						backendStatus={backendStatus}
						statusMessage={statusMessage}
						errorMessage={errorMessage}
					/>

					<main className="flex-1 px-4 py-6 sm:px-6 lg:px-8">
						<div className="grid gap-6 xl:grid-cols-[minmax(0,1.9fr)_400px]">
							<section className="min-w-0 space-y-6">
								<ScannerOverview data={data} />
								<ScannerResultsPanel data={data} />
							</section>

							<ScannerAuditPanel data={data} />
						</div>
					</main>

					<ScannerProductFooter />
				</div>
			</div>
		</div>
	);
}
