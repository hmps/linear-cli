import type { LinearClient } from "@linear/sdk";

export const fetchUser = async (linearClient: LinearClient, idOrEmail: string) => {
  let user;
  if (idOrEmail.includes('@')) {
    user = await linearClient.user({ email: idOrEmail });
  } else {
    user = await linearClient.user({ id: idOrEmail });
  }
  if (!user) throw new Error(`User ${idOrEmail} not found`);
  const assignedIssuesData = await user.assignedIssues({ first: 10 });
  const assignedIssues = assignedIssuesData.nodes.map(i => ({
    id: i.id,
    identifier: i.identifier,
    title: i.title
  }));
  const output = {
    id: user.id,
    name: user.name,
    email: user.email,
    assignedIssues
  };
  console.log(JSON.stringify(output, null, 2));
};
