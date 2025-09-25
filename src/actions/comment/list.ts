import type { LinearClient } from "@linear/sdk";

export const listComments = async (
	linearClient: LinearClient,
	issueId: string,
	options: { limit?: string },
) => {
	const issue = await linearClient.issue(issueId);
	const first = parseInt(options.limit || "50", 10);
	const commentsData = await issue.comments({ first });
	const nodes = await Promise.all(
		commentsData.nodes.map(async (c) => ({
			id: c.id,
			body: c.body,
			createdAt: c.createdAt,
			author: { id: (await c.user)?.id, name: (await c.user)?.name },
		})),
	);
	const output = {
		nodes,
		pageInfo: {
			hasNextPage: commentsData.pageInfo?.hasNextPage,
			endCursor: commentsData.pageInfo?.endCursor,
		},
	};
	console.log(JSON.stringify(output, null, 2));
};
