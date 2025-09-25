import type { LinearClient } from "@linear/sdk";

export const listProjectIssues = async (
	linearClient: LinearClient,
	projectId: string,
	options: { limit?: number; after?: string },
) => {
	const project = await linearClient.project(projectId);
	if (!project) throw new Error(`Project ${projectId} not found`);

	const { limit = 20, after } = options;

	const issuesData = await project.issues({
		first: limit,
		after,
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
