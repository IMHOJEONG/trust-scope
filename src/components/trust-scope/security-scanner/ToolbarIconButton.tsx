import type { Bell } from "lucide-react";

export default function ToolbarIconButton({
	icon: Icon,
	label,
}: {
	icon: typeof Bell;
	label: string;
}) {
	return (
		<button
			type="button"
			className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-transparent text-[#dce7fb] transition hover:border-[rgba(120,140,150,0.22)] hover:bg-[rgba(23,31,51,0.68)]"
		>
			<span className="sr-only">{label}</span>
			<Icon className="h-5 w-5" />
		</button>
	);
}
