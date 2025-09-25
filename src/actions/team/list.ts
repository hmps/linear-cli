import type { LinearClient } from "@linear/sdk";

export const teamList = async (
	linearClient: LinearClient,
	..._args: unknown[]
) => {
	const teams = await linearClient.teams();
	for (const team of teams.nodes) {
		console.log(`${team.key}: ${team.name}`);
	}
};
