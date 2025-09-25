import type { LinearClient } from "@linear/sdk";

export const createComment = async (
	linearClient: LinearClient,
	issueId: string,
	body: string,
	options: { parent?: string },
) => {
	const issue = await linearClient.issue(issueId);
	if (!issue) throw new Error(`Issue ${issueId} not found`);
	const commentInput: { body: string; issueId: string; parentId?: string } = {
		body,
		issueId,
	};
	if (options.parent) commentInput.parentId = options.parent;
	const result = await linearClient.createComment(commentInput);
	const comment = await result.comment;
	if (!comment) throw new Error("Failed to create comment");
	console.log(JSON.stringify({ id: comment.id }, null, 2));
};
