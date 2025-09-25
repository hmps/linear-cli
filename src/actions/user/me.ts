import type { LinearClient, Organization, Team } from "@linear/sdk";

export const me = async (linearClient: LinearClient, ..._args: unknown[]) => {
  const user = await linearClient.viewer;
  const org = await user.organization;
  const teamsData = await org.teams();
  const teams = teamsData.nodes.map((team: Team) => ({
    id: team.id,
    key: team.key,
    name: team.name,
  }));
  const output = {
    user: {
      id: user.id,
      name: user.displayName,
      email: user.email,
    },
    organization: {
      id: org.id,
      name: org.name,
    },
    teams,
  };
  console.log(JSON.stringify(output, null, 2));
};
