import type { LinearClient } from "@linear/sdk";
import { escapeXml } from "../../utils";
import { prompt } from "../../xml-prompt";

export const viewIssue = async (
	linearClient: LinearClient,
	...args: unknown[]
) => {
	const input = args[0] as string | undefined;
	let issueId: string;

	if (input !== undefined && input.trim() !== "") {
		issueId = input.trim();
	} else {
		const branchResult = await Bun.$`git branch --show-current`;
		if (branchResult.exitCode !== 0) {
			throw new Error("Could not determine current branch.");
		}
		const branch = branchResult.text().trim();
		const match = branch.match(/([A-Z]+-\d+)/);
		if (!match || !match[1]) {
			throw new Error(
				`No Linear issue ID found in current branch name: ${branch}`,
			);
		}
		issueId = match[1];
	}

	const issue = await linearClient.issue(issueId);
	if (!issue) {
		throw new Error(`Issue ${issueId} not found.`);
	}

	console.log(
		prompt()
			.open("issue")
			.tag("identifier", escapeXml(issue.identifier))
			.tag("title", escapeXml(issue.title))
			.tag("description", escapeXml(issue.description || ""))
			.close("issue")
			.toString(),
	);
};
