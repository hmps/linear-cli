import type { LinearClient } from "@linear/sdk";

export const searchIssuesGlobal = async (
	linearClient: LinearClient,
	query: string,
	options: { limit?: number } = {},
) => {
	const { limit = 20 } = options;

	const issuesData = await linearClient.issues({
		filter: { title: { contains: query } },
		first: limit,
	});

	const issues = await Promise.all(
		issuesData.nodes.map(async (issue) => ({
			id: issue.id,
			identifier: issue.identifier,
			title: issue.title,
			state: (await issue.state)?.name,
			assignee: (await issue.assignee)?.name,
			priority: issue.priority,
			estimate: issue.estimate,
			createdAt: issue.createdAt,
			updatedAt: issue.updatedAt,
		})),
	);

	const output = {
		issues,
		pageInfo: {
			hasNextPage: issuesData.pageInfo.hasNextPage,
			endCursor: issuesData.pageInfo.endCursor,
		},
	};

	console.log(JSON.stringify(output, null, 2));
};
