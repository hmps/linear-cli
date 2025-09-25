import type { LinearClient } from "@linear/sdk";

export const fetchTeam = async (linearClient: LinearClient, key: string) => {
  const teamsData = await linearClient.teams();
  const team = teamsData.nodes.find(t => t.key === key);
  if (!team) throw new Error(`Team ${key} not found`);
  const cyclesData = await team.cycles();
  const projectsData = await team.projects();
  const labelsData = await team.issueLabels();
  const cycles = cyclesData.nodes.map(c => ({ id: c.id, name: c.name, number: c.number }));
  const projects = projectsData.nodes.map(p => ({ id: p.id, name: p.name }));
  const labels = labelsData.nodes.map(l => ({ id: l.id, name: l.name, color: l.color }));
  const output = {
    id: team.id,
    key: team.key,
    name: team.name,
    cycles,
    projects,
    labels
  };
  console.log(JSON.stringify(output, null, 2));
}
