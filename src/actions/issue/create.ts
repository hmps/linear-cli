import type { LinearClient } from "@linear/sdk";


export const createIssue = async (
  linearClient: LinearClient,
  title: string,
  options: any
) => {
  let teamId: string | undefined;
  if (options.team) {
    const teamsData = await linearClient.teams();
    const team = teamsData.nodes.find(t => t.key === options.team);
    if (!team) {
      throw new Error(`Team ${options.team} not found`);
    }
    teamId = team.id;
  }

  const input: any = {
    title,
    description: options.description,
    teamId,
    assigneeId: options.assignee,
    priority: options.priority ? { label: options.priority } : undefined,
    labelIds: options.labels ? options.labels.split(',').map((id: string) => id.trim()) : undefined,
    estimate: options.estimate ? parseFloat(options.estimate) : undefined,
  };

  // Remove undefined fields
  Object.keys(input).forEach(key => input[key] === undefined && delete input[key]);

  const result = await linearClient.createIssue(input);
  const createdIssue = await result.issue;
  if (!createdIssue) {
    throw new Error('Failed to create issue');
  }
  console.log(JSON.stringify({ id: createdIssue.id, identifier: createdIssue.identifier }, null, 2));
};
