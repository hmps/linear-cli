import type { LinearClient } from "@linear/sdk";
import { escapeXml } from "../../utils";
import { prompt } from "../../xml-prompt";

export const searchIssues = async (
	linearClient: LinearClient,
	...args: unknown[]
) => {
	const query = args[0] as string;
	const results = await linearClient.searchIssues(query, { first: 20 });
	if (results.nodes.length === 0) {
		console.log(prompt().open("issues").close("issues").toString());
		return;
	}
	let xmlBuilder = prompt().open("issues");
	for (const node of results.nodes) {
		const issue = node;
		const desc = issue.description
			? issue.description.length > 200
				? `${issue.description.substring(0, 200)}...`
				: issue.description
			: "";
		xmlBuilder = xmlBuilder
			.open("issue")
			.tag("identifier", escapeXml(issue.identifier))
			.tag("title", escapeXml(issue.title))
			.tag("description", escapeXml(desc))
			.close("issue");
	}
	console.log(xmlBuilder.close("issues").toString());
};
