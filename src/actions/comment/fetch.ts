import type { LinearClient } from "@linear/sdk";

export const fetchComment = async (linearClient: LinearClient, id: string) => {
  const comment = await linearClient.comment({ id });
  if (!comment) throw new Error('Comment not found');
  console.log(JSON.stringify(comment, null, 2));
};
