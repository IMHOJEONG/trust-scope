import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/speakers/$slug")({
	beforeLoad: ({ params }) => {
		throw redirect({
			to: "/example/speakers/$slug",
			params,
		});
	},
});
