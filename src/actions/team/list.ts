import type { LinearClient } from "@linear/sdk";

export const teamList = async (
	linearClient: LinearClient,
	..._args: unknown[]
) => {
	const teamsData = await linearClient.teams();
	const teams = teamsData.nodes.map((team) => ({
		id: team.id,
		key: team.key,
		name: team.name,
	}));
	console.log(JSON.stringify(teams, null, 2));
};
