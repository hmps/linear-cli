import type { LinearClient } from "@linear/sdk";

export const relations = async (linearClient: LinearClient, id: string, options: any) => {
  const issue = await linearClient.issue(id);
  if (!issue) throw new Error(`Issue ${id} not found`);
  const first = parseInt(options.limit || '20');
  const after = options.after;
  let filter: any = {};
  if (options.type) filter.type = { eq: options.type };
  const relationsData = await issue.relations({ filter, first, after });
  const relations = relationsData.nodes.map(rel => ({
    id: rel.id,
    type: rel.type,
    target: {
      id: rel.target.id,
      identifier: rel.target.identifier,
      title: rel.target.title
    }
  }));
  const output = {
    nodes: relations,
    pageInfo: {
      hasNextPage: relationsData.pageInfo.hasNextPage,
      endCursor: relationsData.pageInfo.endCursor
    }
  };
  console.log(JSON.stringify(output, null, 2));
}
