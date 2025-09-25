import type { LinearClient } from "@linear/sdk";

export const searchIssues = async (
	linearClient: LinearClient,
	query: string,
	options: {
		team?: string;
		state?: string;
		labels?: string;
		limit?: string;
		after?: string;
	},
) => {
	const filter: {
		team?: { key: { eq: string } };
		state?: { id: { eq: string } };
		labels?: { id: { in: string[] } };
	} = {};
	if (options.team) {
		filter.team = { key: { eq: options.team } };
	}
	if (options.state) {
		filter.state = { id: { eq: options.state } };
	}
	if (options.labels) {
		filter.labels = { id: { in: options.labels.split(",") } };
	}
	const first = parseInt(options.limit || "20", 10);
	const after = options.after;
	const results = await linearClient.searchIssues(query, {
		filter,
		first,
		after,
	});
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
		totalCount: results.totalCount || results.nodes.length,
		nodes,
		pageInfo: {
			hasNextPage: results.pageInfo.hasNextPage,
			endCursor: results.pageInfo.endCursor,
		},
	};
	console.log(JSON.stringify(output, null, 2));
};
