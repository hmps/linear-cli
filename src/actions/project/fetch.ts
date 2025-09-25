import type { LinearClient } from "@linear/sdk";

export const fetchProject = async (linearClient: LinearClient, id: string) => {
	const project = await linearClient.project(id);
	if (!project) throw new Error(`Project ${id} not found`);

	const issuesData = await project.issues({ first: 100 });
	const issues = await Promise.all(
		issuesData.nodes.map(async (i) => ({
			id: i.id,
			identifier: i.identifier,
			title: i.title,
			state: (await i.state)?.name,
			assignee: (await i.assignee)?.name,
			priority: i.priority,
			estimate: i.estimate,
			createdAt: i.createdAt,
			updatedAt: i.updatedAt,
		})),
	);

	const output = {
		id: project.id,
		name: project.name,
		description: project.description,
		issues,
	};

	console.log(JSON.stringify(output, null, 2));
};
