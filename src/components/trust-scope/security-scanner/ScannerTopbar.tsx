import { Bell, CircleHelp, Search, Settings } from "lucide-react";
import type { SecurityScannerScreenData } from "#/lib/trust-scope/security-scanner";
import ToolbarIconButton from "./ToolbarIconButton";

export default function ScannerTopbar({
	data,
}: {
	data: Pick<SecurityScannerScreenData, "address">;
}) {
	return (
		<header className="border-b border-[rgba(120,140,150,0.22)] px-4 py-4 sm:px-6 lg:px-8">
			<div className="flex flex-col gap-4 lg:flex-row lg:items-center">
				<div className="flex min-w-0 flex-1 items-center gap-3 rounded-2xl border border-[rgba(120,140,150,0.24)] bg-[rgba(23,31,51,0.74)] px-5 py-3 text-[var(--muted-foreground)] shadow-[inset_0_1px_0_rgba(255,255,255,0.03)]">
					<Search className="h-5 w-5 flex-none text-[#d9e4f9]" />
					<span className="truncate font-mono text-[15px] text-[#97a4bb]">
						{data.address}
					</span>
				</div>

				<div className="flex items-center justify-end gap-2 text-[#dbe5f7]">
					<ToolbarIconButton icon={Bell} label="Notifications" />
					<ToolbarIconButton icon={Settings} label="Settings" />
					<ToolbarIconButton icon={CircleHelp} label="Help" />
					<div className="ml-1 flex h-10 w-10 items-center justify-center rounded-full border border-[rgba(120,140,150,0.24)] bg-[radial-gradient(circle_at_30%_30%,rgba(73,239,191,0.35),transparent_35%),linear-gradient(180deg,#152543,#0a162c)] text-[11px] font-semibold tracking-[0.14em] text-[#d8e8ff]">
						TS
					</div>
				</div>
			</div>
		</header>
	);
}
