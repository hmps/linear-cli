import type { LinearClient } from "@linear/sdk";

export const listCycles = async (
	linearClient: LinearClient,
	options: { team?: string; active?: boolean; limit?: number },
) => {
	const { team: teamKey, limit = 20 } = options;

	let cyclesData: Awaited<
		ReturnType<
			Awaited<ReturnType<typeof linearClient.teams>>["nodes"][0]["cycles"]
		>
	>;
	if (teamKey) {
		const teamsData = await linearClient.teams();
		const team = teamsData.nodes.find((t) => t.key === teamKey);
		if (!team) throw new Error(`Team ${teamKey} not found`);
		cyclesData = await team.cycles({
			first: limit,
		});
	} else {
		// If no team specified, list from all teams or current user's teams? For simplicity, assume user's teams.
		const me = await linearClient.viewer;
		const _teamsData = await me.teams();
		// But to keep simple, perhaps list global cycles if possible, but Linear cycles are per team.
		// Actually, cycles are per team, so require team key.
		throw new Error("Team key is required to list cycles");
	}

	const cycles = await Promise.all(
		cyclesData.nodes.map(async (cycle) => {
			const teamObj = await cycle.team;
			if (!teamObj) {
				throw new Error(`Team not found for cycle ${cycle.id}`);
			}
			return {
				id: cycle.id,
				name: cycle.name,
				number: cycle.number,
				startsAt: cycle.startsAt,
				endsAt: cycle.endsAt,
				team: { id: teamObj.id, key: teamObj.key },
			};
		}),
	);

	const output = {
		cycles,
		pageInfo: {
			hasNextPage: cyclesData.pageInfo.hasNextPage,
			endCursor: cyclesData.pageInfo.endCursor,
		},
	};

	console.log(JSON.stringify(output, null, 2));
};
