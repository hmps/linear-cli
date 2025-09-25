import type { LinearClient } from "@linear/sdk";

export const listUsers = async (linearClient: LinearClient, options: any) => {
  let team;
  if (options.team) {
    const teamsData = await linearClient.teams();
    team = teamsData.nodes.find(t => t.key === options.team);
    if (!team) throw new Error(`Team ${options.team} not found`);
  } else {
    const teamsData = await linearClient.teams();
    if (teamsData.nodes.length === 0) throw new Error('No accessible teams');
    team = teamsData.nodes[0];
  }
  const usersData = await team.users();
  const users = usersData.nodes.map(u => ({
    id: u.id,
    name: u.name,
    email: u.email
  }));
  console.log(JSON.stringify(users, null, 2));
};
