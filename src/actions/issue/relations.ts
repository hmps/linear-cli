import type { LinearClient } from "@linear/sdk";

export const relations = async (
	linearClient: LinearClient,
	id: string,
	options: { limit?: string; after?: string },
) => {
	const issue = await linearClient.issue(id);
	if (!issue) throw new Error(`Issue ${id} not found`);
	const first = parseInt(options.limit || "20", 10);
	const after = options.after;
	const relationsData = await issue.relations({ first, after });
	const relations = await Promise.all(
		relationsData.nodes.map(async (rel) => {
			const related = await rel.relatedIssue;
			return {
				id: rel.id,
				type: rel.type,
				relatedIssue: related
					? {
							id: related.id,
							identifier: related.identifier,
							title: related.title,
						}
					: null,
			};
		}),
	);
	const output = {
		nodes: relations,
		pageInfo: {
			hasNextPage: relationsData.pageInfo.hasNextPage,
			endCursor: relationsData.pageInfo.endCursor,
		},
	};
	console.log(JSON.stringify(output, null, 2));
};
