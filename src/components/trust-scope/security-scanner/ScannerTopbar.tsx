import { Bell, CircleHelp, Search, Settings } from "lucide-react";
import ToolbarIconButton from "./ToolbarIconButton";

type BackendStatus = "checking" | "online" | "offline";

export default function ScannerTopbar({
	address,
	onAddressChange,
	onSubmit,
	isScanning,
	backendStatus,
	statusMessage,
	errorMessage,
}: {
	address: string;
	onAddressChange: (value: string) => void;
	onSubmit: () => void;
	isScanning: boolean;
	backendStatus: BackendStatus;
	statusMessage: string;
	errorMessage: string | null;
}) {
	const backendStatusLabel =
		backendStatus === "online"
			? "Backend Online"
			: backendStatus === "offline"
				? "Backend Offline"
				: "Checking Backend";

	const backendStatusClassName =
		backendStatus === "online"
			? "border-[rgba(78,222,163,0.28)] bg-[rgba(20,60,53,0.5)] text-[#66f0c0]"
			: backendStatus === "offline"
				? "border-[rgba(255,180,171,0.22)] bg-[rgba(67,28,38,0.52)] text-[#ffb8b0]"
				: "border-[rgba(120,140,150,0.22)] bg-[rgba(23,31,51,0.74)] text-[#a9b7cf]";

	return (
		<header className="border-b border-[rgba(120,140,150,0.22)] px-4 py-4 sm:px-6 lg:px-8">
			<div className="flex flex-col gap-4">
				<div className="flex flex-col gap-4 xl:flex-row xl:items-center">
					<form
						className="flex min-w-0 flex-1 flex-col gap-3 rounded-2xl border border-[rgba(120,140,150,0.24)] bg-[rgba(23,31,51,0.74)] px-5 py-3 text-[var(--muted-foreground)] shadow-[inset_0_1px_0_rgba(255,255,255,0.03)] lg:flex-row lg:items-center"
						onSubmit={(event) => {
							event.preventDefault();
							onSubmit();
						}}
					>
						<Search className="h-5 w-5 flex-none text-[#d9e4f9]" />
						<input
							type="url"
							value={address}
							onChange={(event) => onAddressChange(event.target.value)}
							placeholder="https://api.production-scope.io"
							className="min-w-0 flex-1 bg-transparent font-mono text-[15px] text-[#dce7fb] outline-none placeholder:text-[#74819b]"
						/>
						<button
							type="submit"
							disabled={isScanning}
							className="inline-flex items-center justify-center rounded-xl border border-[#4fddb0] bg-[rgba(21,64,61,0.78)] px-4 py-2 font-mono text-[14px] text-[#66f0c0] transition hover:bg-[rgba(27,81,74,0.92)] disabled:cursor-not-allowed disabled:opacity-60"
						>
							{isScanning ? "Scanning..." : "Run Scan"}
						</button>
					</form>

					<div className="flex flex-wrap items-center justify-end gap-2 text-[#dbe5f7]">
						<span
							className={`inline-flex h-10 items-center rounded-full border px-4 font-mono text-[12px] ${backendStatusClassName}`}
						>
							{backendStatusLabel}
						</span>
						<ToolbarIconButton icon={Bell} label="Notifications" />
						<ToolbarIconButton icon={Settings} label="Settings" />
						<ToolbarIconButton icon={CircleHelp} label="Help" />
						<div className="ml-1 flex h-10 w-10 items-center justify-center rounded-full border border-[rgba(120,140,150,0.24)] bg-[radial-gradient(circle_at_30%_30%,rgba(73,239,191,0.35),transparent_35%),linear-gradient(180deg,#152543,#0a162c)] text-[11px] font-semibold tracking-[0.14em] text-[#d8e8ff]">
							TS
						</div>
					</div>
				</div>

				<p className="font-mono text-[13px] text-[#8d9ab2]">{statusMessage}</p>
				{errorMessage ? (
					<p className="rounded-xl border border-[rgba(255,180,171,0.18)] bg-[rgba(67,28,38,0.35)] px-4 py-3 font-mono text-[13px] text-[#ffc2ba]">
						{errorMessage}
					</p>
				) : null}
			</div>
		</header>
	);
}
