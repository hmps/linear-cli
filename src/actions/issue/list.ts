import type { LinearClient } from "@linear/sdk";

export const listIssues = async (
	linearClient: LinearClient,
	options: {
		team?: string;
		cycle?: string;
		project?: string;
		labels?: string;
		assignee?: string;
		archived?: boolean;
		limit?: string;
		after?: string;
	},
) => {
	const filter: {
		team?: { key: { eq: string } };
		cycle?: { id: { eq: string } };
		project?: { id: { eq: string } };
		labels?: { id: { in: string[] } };
		assignee?: { id: { eq: string } };
		archived?: boolean;
	} = {};
	if (options.team) filter.team = { key: { eq: options.team } };
	if (options.cycle) filter.cycle = { id: { eq: options.cycle } };
	if (options.project) filter.project = { id: { eq: options.project } };
	if (options.labels) filter.labels = { id: { in: options.labels.split(",") } };
	if (options.assignee) filter.assignee = { id: { eq: options.assignee } };
	if (options.archived !== undefined) filter.archived = options.archived;
	const first = parseInt(options.limit || "20", 10);
	const after = options.after;
	const results = await linearClient.issues({ filter, first, after });
	const nodes = await Promise.all(
		results.nodes.map(async (issue) => {
			const state = await issue.state;
			const team = await issue.team;
			return {
				id: issue.id,
				identifier: issue.identifier,
				title: issue.title,
				description: issue.description,
				state: {
					id: state?.id || null,
					name: state?.name || null,
				},
				team: {
					key: team?.key || null,
				},
			};
		}),
	);
	const output = {
		totalCount: results.nodes.length,
		nodes,
		pageInfo: {
			hasNextPage: results.pageInfo.hasNextPage,
			endCursor: results.pageInfo.endCursor,
		},
	};
	console.log(JSON.stringify(output, null, 2));
};
