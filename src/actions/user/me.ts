import type { LinearClient } from "@linear/sdk";

export const me = async (linearClient: LinearClient, ..._args: unknown[]) => {
	const viewer = await linearClient.viewer;
	console.log(`${viewer.displayName} <${viewer.email}>`);
};
