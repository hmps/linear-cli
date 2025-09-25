import type { LinearClient } from "@linear/sdk";

export const createComment = async (
  linearClient: LinearClient,
  issueId: string,
  body: string,
  options: any
) => {
  const issue = await linearClient.issue(issueId);
  const input = { body };
  if (options.parent) input.parentId = options.parent;
  const result = await issue.commentCreate(input);
  const comment = await result.comment;
  if (!comment) throw new Error('Failed to create comment');
  console.log(JSON.stringify({ id: comment.id }, null, 2));
};
