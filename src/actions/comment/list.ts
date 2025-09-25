import type { LinearClient } from "@linear/sdk";

export const listComments = async (linearClient: LinearClient, issueId: string, options: any) => {
  const issue = await linearClient.issue(issueId);
  const first = parseInt(options.limit || '50');
  let commentOptions = { first };
  if (options.parent) {
    commentOptions.filter = { parent: { id: { eq: options.parent } } };
  }
  const commentsData = await issue.comments(commentOptions);
  const nodes = commentsData.nodes.map(c => ({
    id: c.id,
    body: c.body,
    createdAt: c.createdAt,
    author: { id: c.user?.id, name: c.user?.name }
  }));
  const output = {
    nodes,
    pageInfo: {
      hasNextPage: commentsData.pageInfo?.hasNextPage,
      endCursor: commentsData.pageInfo?.endCursor
    }
  };
  console.log(JSON.stringify(output, null, 2));
};
