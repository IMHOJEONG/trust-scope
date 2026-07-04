import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/talks/$slug")({
	beforeLoad: ({ params }) => {
		throw redirect({
			to: "/example/talks/$slug",
			params,
		});
	},
});
