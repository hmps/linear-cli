import type { LinearClient } from "@linear/sdk";

export const listAttachments = async (
	linearClient: LinearClient,
	issueId: string,
) => {
	const issue = await linearClient.issue(issueId);
	if (!issue) throw new Error(`Issue ${issueId} not found`);

	const attachmentsData = await issue.attachments({ first: 100 });

	const attachments = await Promise.all(
		attachmentsData.nodes.map(async (attachment) => ({
			id: attachment.id,
			url: attachment.url,
			title: attachment.title,
			createdAt: attachment.createdAt,
			user: (await attachment.creator)?.name,
		})),
	);

	const output = {
		attachments,
		pageInfo: {
			hasNextPage: attachmentsData.pageInfo.hasNextPage,
			endCursor: attachmentsData.pageInfo.endCursor,
		},
	};

	console.log(JSON.stringify(output, null, 2));
};
