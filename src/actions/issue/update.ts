import type { LinearClient } from "@linear/sdk";

export const updateIssue = async (linearClient: LinearClient, id: string, options: any) => {
  const input: any = {};
  if (options.title !== undefined) input.title = options.title;
  if (options.description !== undefined) input.description = options.description;
  if (options.assignee !== undefined) input.assigneeId = options.assignee;
  if (options.priority) input.priority = { label: options.priority };
  if (options.state) input.stateId = options.state;
  if (options.due) input.dueAt = options.due;
  if (options.addLabels) input.addLabelIds = options.addLabels.split(',').map((s: string) => s.trim());
  if (options.removeLabels) input.removeLabelIds = options.removeLabels.split(',').map((s: string) => s.trim());
  Object.keys(input).forEach(k => input[k] === undefined && delete input[k]);
  const result = await linearClient.updateIssue(id, input);
  const updatedIssue = await result.issue;
  if (!updatedIssue) throw new Error('Failed to update issue');
  console.log(JSON.stringify(updatedIssue, null, 2));
};
