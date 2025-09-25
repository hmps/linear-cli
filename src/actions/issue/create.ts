import type { LinearClient } from "@linear/sdk";

export const createIssue = async (
	linearClient: LinearClient,
	title: string,
	options: {
		team?: string;
		description?: string;
		assignee?: string;
		priority?: string;
		labels?: string;
		estimate?: string;
	},
) => {
	let teamId: string;
	if (options.team) {
		const teamsData = await linearClient.teams();
		const team = teamsData.nodes.find((t) => t.key === options.team);
		if (!team) {
			throw new Error(`Team ${options.team} not found`);
		}
		teamId = team.id;
	} else {
		// If no team specified, use the first available team
		const teamsData = await linearClient.teams();
		if (teamsData.nodes.length === 0) {
			throw new Error("No teams available");
		}
		const firstTeam = teamsData.nodes[0];
		if (!firstTeam) {
			throw new Error("No teams available");
		}
		teamId = firstTeam.id;
	}

	const input: {
		title: string;
		description?: string;
		teamId: string;
		assigneeId?: string;
		priority?: number;
		labelIds?: string[];
		estimate?: number;
		[key: string]: unknown;
	} = {
		title,
		description: options.description,
		teamId,
		assigneeId: options.assignee,
		priority: options.priority ? parseInt(options.priority, 10) : undefined,
		labelIds: options.labels
			? options.labels.split(",").map((id: string) => id.trim())
			: undefined,
		estimate: options.estimate ? parseFloat(options.estimate) : undefined,
	};

	// Remove undefined fields
	Object.keys(input).forEach((key) => {
		if (input[key] === undefined) {
			delete input[key];
		}
	});

	const result = await linearClient.createIssue(input);
	const createdIssue = await result.issue;
	if (!createdIssue) {
		throw new Error("Failed to create issue");
	}
	console.log(
		JSON.stringify(
			{ id: createdIssue.id, identifier: createdIssue.identifier },
			null,
			2,
		),
	);
};
