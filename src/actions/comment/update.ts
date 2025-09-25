import type { LinearClient } from "@linear/sdk";

export const updateComment = async (
	linearClient: LinearClient,
	id: string,
	body: string,
) => {
	const comment = await linearClient.comment({ id });
	if (!comment) throw new Error("Comment not found");
	const result = await comment.update({ body });
	const updated = await result.comment;
	if (!updated) throw new Error("Failed to update comment");
	console.log(JSON.stringify(updated, null, 2));
};
