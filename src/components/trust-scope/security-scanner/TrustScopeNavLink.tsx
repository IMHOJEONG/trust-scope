import type { TrustScopeNavItem } from "#/lib/trust-scope/security-scanner";
import { navIconMap } from "./security-scanner.config";

export default function TrustScopeNavLink({
	item,
}: {
	item: TrustScopeNavItem;
}) {
	const Icon = navIconMap[item.icon];

	return (
		<button
			type="button"
			className={`flex w-full items-center gap-4 rounded-sm border px-4 py-4 text-left transition ${
				item.active
					? "border-transparent bg-[rgba(16,55,58,0.82)] text-[#57f2c2] shadow-[inset_-2px_0_0_#57f2c2]"
					: "border-transparent text-[#bdc8dc] hover:bg-[rgba(27,37,61,0.72)] hover:text-[#eef7ff]"
			}`}
		>
			<Icon className="h-5 w-5 flex-none" />
			<span className="font-mono text-[16px]">{item.label}</span>
		</button>
	);
}
