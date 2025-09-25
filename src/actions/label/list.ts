import type { LinearClient } from "@linear/sdk";

export const listLabels = async (
	linearClient: LinearClient,
	options: { team?: string },
) => {
	const { team: teamKey } = options;

	if (!teamKey) {
		throw new Error("Team key is required to list labels");
	}

	const teamsData = await linearClient.teams();
	const team = teamsData.nodes.find((t) => t.key === teamKey);
	if (!team) throw new Error(`Team ${teamKey} not found`);

	const labelsData = await team.labels({ first: 100 });

	const labels = labelsData.nodes.map((label) => ({
		id: label.id,
		name: label.name,
		color: label.color,
		description: label.description,
	}));

	const output = {
		labels,
		pageInfo: {
			hasNextPage: labelsData.pageInfo.hasNextPage,
			endCursor: labelsData.pageInfo.endCursor,
		},
	};

	console.log(JSON.stringify(output, null, 2));
};
