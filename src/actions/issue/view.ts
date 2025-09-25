import type { LinearClient } from "@linear/sdk";

export const viewIssue = async (
	linearClient: LinearClient,
	...args: unknown[]
) => {
	let issueId = args[0] as string;
	if (!issueId?.trim()) {
		throw new Error("Issue ID is required.");
	}
	issueId = issueId.trim();

	const issue = await linearClient.issue(issueId);
	if (!issue) {
		throw new Error(`Issue ${issueId} not found.`);
	}

	const assignee = await issue.assignee;
	const team = await issue.team;
	const state = await issue.state;
	const cycle = await issue.cycle;
	const project = await issue.project;

	const labelsData = await issue.labels();
	const labels = labelsData.nodes.map((label) => ({
		name: label.name,
		color: label.color,
	}));

	const commentsData = await issue.comments({ first: 5 });
	const comments = commentsData.nodes.map((comment) => ({
		id: comment.id,
		body: comment.body,
		createdAt: comment.createdAt,
	}));

	const attachmentsData = await issue.attachments();
	const attachments = attachmentsData.nodes.map((attachment) => ({
		url: attachment.url,
	}));

	const output = {
		id: issue.id,
		identifier: issue.identifier,
		title: issue.title,
		description: issue.description,
		assignee: assignee
			? {
					id: assignee.id,
					name: assignee.displayName,
				}
			: null,
		team: team
			? {
					id: team.id,
					key: team.key,
					name: team.name,
				}
			: null,
		state: state
			? {
					id: state.id,
					name: state.name,
				}
			: null,
		cycle: cycle
			? {
					id: cycle.id,
					name: cycle.name,
				}
			: null,
		project: project
			? {
					id: project.id,
					name: project.name,
				}
			: null,
		labels,
		comments,
		attachments,
	};

	console.log(JSON.stringify(output, null, 2));
};
