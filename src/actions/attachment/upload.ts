import { readFile } from "node:fs/promises";
import type { LinearClient } from "@linear/sdk";

export const uploadAttachment = async (
	linearClient: LinearClient,
	issueId: string,
	filePath: string,
) => {
	const issue = await linearClient.issue(issueId);
	if (!issue) throw new Error(`Issue ${issueId} not found`);

	const _fileBuffer = await readFile(filePath);
	const fileName = filePath.split("/").pop() || "attachment";

	// Note: This is a placeholder implementation - actual file upload would require
	// uploading to Linear's attachment service first
	const result = await linearClient.createAttachment({
		title: fileName,
		url: `file://${filePath}`, // Dummy URL; implement proper file upload separately
		issueId: issueId,
	});
	const attachment = await result.attachment;
	if (!attachment) throw new Error("Failed to create attachment");

	const output = {
		id: attachment.id,
		title: attachment.title,
		url: attachment.url,
		createdAt: attachment.createdAt,
		user: (await attachment.creator)?.name,
	};

	console.log(JSON.stringify(output, null, 2));
};
