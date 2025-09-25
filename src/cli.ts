#!/usr/bin/env bun
import { LinearClient, InvalidInputLinearError, LinearError } from "@linear/sdk";
import { Command } from "commander";
import { searchIssues } from "@/actions/issue/search";
import { viewIssue } from "@/actions/issue/view";
import { teamList } from "@/actions/team/list";
import { me } from "@/actions/user/me";
import { createIssue } from "@/actions/issue/create";
import { updateIssue } from "@/actions/issue/update";
import { listUsers } from "@/actions/user/list";
import { listProjectIssues } from "@/actions/project/issues";
import { uploadAttachment } from "@/actions/attachment/upload";
import { listIssues } from "@/actions/issue/list";
import { fetchComment } from "@/actions/comment/fetch";
import { listComments } from "@/actions/comment/list";
import { createComment } from "@/actions/comment/create";
import { fetchProject } from "@/actions/project/fetch";
import { listCycles } from "@/actions/cycle/list";
import { listLabels } from "@/actions/label/list";
import { searchIssuesGlobal } from "@/actions/search/issues";
import { listAttachments } from "@/actions/attachment/list";
import { fetchUser } from "@/actions/user/fetch";
import { relations as issueRelations } from "@/actions/issue/relations";
import { updateComment } from "@/actions/comment/update";
import { fetchTeam } from "@/actions/team/fetch";
import { errorHandler } from "./with-error-handling";

const linearApiKey = process.env.LINEAR_API_KEY;

if (!linearApiKey) {
	console.error(
		"Error: LINEAR_API_KEY environment variable is not set. Please set it and try again.",
	);
	process.exit(1);
}

const client = () => new LinearClient({ apiKey: linearApiKey });
const withErrorHandling = errorHandler(client);

const program = new Command().name("linear");

program.command("whoami").action(withErrorHandling(me));

program.command("teams").action(withErrorHandling(teamList));

const userCmd = program.command("user").description("Manage users");

userCmd
	.command("list")
	.description("List team members")
	.option("--team <key>")
	.action(async (cmd) => {
		const options = cmd.opts();
		const linearClient = client();
		try {
			await listUsers(linearClient, options);
		} catch (error: unknown) {
			if (error instanceof InvalidInputLinearError) {
				console.error(`Invalid input error: ${error.message}`);
			} else if (error instanceof LinearError) {
				console.error(`Linear API error: ${error.message}`);
			} else if (error instanceof Error) {
				console.error(`Unexpected error: ${error.message}`);
			} else {
				console.error(`Unexpected error: ${String(error)}`);
			}
			process.exit(1);
		}
		process.exit(0);
	});

program
	.command("search")
	.description("Global search commands")
	.command("issues")
	.description("Global issue search")
	.argument("<query>")
	.action(async (query, cmd) => {
		const linearClient = client();
		try {
			await searchIssuesGlobal(linearClient, query);
		} catch (error: unknown) {
			if (error instanceof InvalidInputLinearError) {
				console.error(`Invalid input error: ${error.message}`);
			} else if (error instanceof LinearError) {
				console.error(`Linear API error: ${error.message}`);
			} else if (error instanceof Error) {
				console.error(`Unexpected error: ${error.message}`);
			} else {
				console.error(`Unexpected error: ${String(error)}`);
			}
			process.exit(1);
		}
		process.exit(0);
	});

const labelCmd = program.command("labels").description("Manage labels");

labelCmd
	.command("list")
	.description("List issue labels")
	.option("--team <key>")
	.action(async (cmd) => {
		const options = cmd.opts();
		const linearClient = client();
		try {
			await listLabels(linearClient, options);
		} catch (error: unknown) {
			if (error instanceof InvalidInputLinearError) {
				console.error(`Invalid input error: ${error.message}`);
			} else if (error instanceof LinearError) {
				console.error(`Linear API error: ${error.message}`);
			} else if (error instanceof Error) {
				console.error(`Unexpected error: ${error.message}`);
			} else {
				console.error(`Unexpected error: ${String(error)}`);
			}
			process.exit(1);
		}
		process.exit(0);
	});

const projectCmd = program.command("project").description("Manage projects");

projectCmd
	.command("fetch")
	.description("Fetch project details")
	.argument("<id>")
	.action(async (id, cmd) => {
		const linearClient = client();
		try {
			await fetchProject(linearClient, id);
		} catch (error: unknown) {
			if (error instanceof InvalidInputLinearError) {
				console.error(`Invalid input error: ${error.message}`);
			} else if (error instanceof LinearError) {
				console.error(`Linear API error: ${error.message}`);
			} else if (error instanceof Error) {
				console.error(`Unexpected error: ${error.message}`);
			} else {
				console.error(`Unexpected error: ${String(error)}`);
			}
			process.exit(1);
		}
		process.exit(0);
	});

const teamCmd = program.command("team").description("Manage teams");

userCmd
	.command("fetch")
	.description("Fetch user details")
	.argument("<id-or-email>")
	.action(async (idOrEmail, cmd) => {
		const linearClient = client();
		try {
			await fetchUser(linearClient, idOrEmail);
		} catch (error: unknown) {
			if (error instanceof InvalidInputLinearError) {
				console.error(`Invalid input error: ${error.message}`);
			} else if (error instanceof LinearError) {
				console.error(`Linear API error: ${error.message}`);
			} else if (error instanceof Error) {
				console.error(`Unexpected error: ${error.message}`);
			} else {
				console.error(`Unexpected error: ${String(error)}`);
			}
			process.exit(1);
		}
		process.exit(0);
	});

const commentCmd = program.command("comment").description("Manage comments");

commentCmd
	.command("fetch")
	.description("Fetch a single comment")
	.argument("<id>")
	.action(async (id) => {
		const linearClient = client();
		try {
			await fetchComment(linearClient, id);
		} catch (error: unknown) {
			if (error instanceof InvalidInputLinearError) {
				console.error(`Invalid input error: ${error.message}`);
			} else if (error instanceof LinearError) {
				console.error(`Linear API error: ${error.message}`);
			} else if (error instanceof Error) {
				console.error(`Unexpected error: ${error.message}`);
			} else {
				console.error(`Unexpected error: ${String(error)}`);
			}
			process.exit(1);
		}
		process.exit(0);
	});

commentCmd
	.command("list")
	.description("List comments on an issue")
	.argument("<issue-id>")
	.option("--parent <id>")
	.option("--limit <n>", "50")
	.action(async (issueId, cmd) => {
		const options = cmd.opts();
		const linearClient = client();
		try {
			await listComments(linearClient, issueId, options);
		} catch (error: unknown) {
			if (error instanceof InvalidInputLinearError) {
				console.error(`Invalid input error: ${error.message}`);
			} else if (error instanceof LinearError) {
				console.error(`Linear API error: ${error.message}`);
			} else if (error instanceof Error) {
				console.error(`Unexpected error: ${error.message}`);
			} else {
				console.error(`Unexpected error: ${String(error)}`);
			}
			process.exit(1);
		}
		process.exit(0);
	});

commentCmd
	.command("create")
	.description("Create a comment")
	.argument("<issue-id>")
	.argument("<body>")
	.option("--parent <id>")
	.action(async (issueId, body, cmd) => {
		const options = cmd.opts();
		const linearClient = client();
		try {
			await createComment(linearClient, issueId, body, options);
		} catch (error: unknown) {
			if (error instanceof InvalidInputLinearError) {
				console.error(`Invalid input error: ${error.message}`);
			} else if (error instanceof LinearError) {
				console.error(`Linear API error: ${error.message}`);
			} else if (error instanceof Error) {
				console.error(`Unexpected error: ${error.message}`);
			} else {
				console.error(`Unexpected error: ${String(error)}`);
			}
			process.exit(1);
		}
		process.exit(0);
	});

commentCmd
	.command("update")
	.description("Update a comment")
	.argument("<id>")
	.argument("<new-body>")
	.action(async (id, body, cmd) => {
		const linearClient = client();
		try {
			await updateComment(linearClient, id, body);
		} catch (error: unknown) {
			if (error instanceof InvalidInputLinearError) {
				console.error(`Invalid input error: ${error.message}`);
			} else if (error instanceof LinearError) {
				console.error(`Linear API error: ${error.message}`);
			} else if (error instanceof Error) {
				console.error(`Unexpected error: ${error.message}`);
			} else {
				console.error(`Unexpected error: ${String(error)}`);
			}
			process.exit(1);
		}
		process.exit(0);
	});

issueCmd
	.command("relations")
	.description("Fetch related issues")
	.argument("<id>")
	.option("--type <relation-type>")
	.option("--limit <n>", "20")
	.option("--after <cursor>")
	.action(async (id, cmd) => {
		const options = cmd.opts();
		const linearClient = client();
		try {
			await issueRelations(linearClient, id, options);
		} catch (error: unknown) {
			if (error instanceof InvalidInputLinearError) {
				console.error(`Invalid input error: ${error.message}`);
			} else if (error instanceof LinearError) {
				console.error(`Linear API error: ${error.message}`);
			} else if (error instanceof Error) {
				console.error(`Unexpected error: ${error.message}`);
			} else {
				console.error(`Unexpected error: ${String(error)}`);
			}
			process.exit(1);
		}
		process.exit(0);
	});

const attachmentCmd = program.command("attachment").description("Manage attachments");

attachmentCmd
	.command("list")
	.description("List attachments on issue")
	.argument("<issue-id>")
	.action(async (issueId, cmd) => {
		const linearClient = client();
		try {
			await listAttachments(linearClient, issueId);
		} catch (error: unknown) {
			if (error instanceof InvalidInputLinearError) {
				console.error(`Invalid input error: ${error.message}`);
			} else if (error instanceof LinearError) {
				console.error(`Linear API error: ${error.message}`);
			} else if (error instanceof Error) {
				console.error(`Unexpected error: ${error.message}`);
			} else {
				console.error(`Unexpected error: ${String(error)}`);
			}
			process.exit(1);
		}
		process.exit(0);
	});

 const teamCmd = program.command("team").description("Manage teams");

teamCmd
	.command("list")
	.description("List all teams")
	.action(withErrorHandling(teamList));

teamCmd
	.command("fetch")
	.description("Fetch team details")
	.argument("<key>")
	.action(async (key, cmd) => {
		const linearClient = client();
		try {
			await fetchTeam(linearClient, key);
		} catch (error: unknown) {
			if (error instanceof InvalidInputLinearError) {
				console.error(`Invalid input error: ${error.message}`);
			} else if (error instanceof LinearError) {
				console.error(`Linear API error: ${error.message}`);
			} else if (error instanceof Error) {
				console.error(`Unexpected error: ${error.message}`);
			} else {
				console.error(`Unexpected error: ${String(error)}`);
			}
			process.exit(1);
		}
		process.exit(0);
	});

const issueCmd = program.command("issue").description("Manage issues");

issueCmd
	.command("list")
	.description("List issues with filters")
	.option("--team <key>")
	.option("--cycle <id>")
	.option("--project <id>")
	.option("--archived")
	.option("--limit <n>", "20")
	.option("--after <cursor>")
	.action(async (cmd) => {
		const options = cmd.opts();
		const linearClient = client();
		try {
			await listIssues(linearClient, options);
		} catch (error: unknown) {
			if (error instanceof InvalidInputLinearError) {
				console.error(`Invalid input error: ${error.message}`);
			} else if (error instanceof LinearError) {
				console.error(`Linear API error: ${error.message}`);
			} else if (error instanceof Error) {
				console.error(`Unexpected error: ${error.message}`);
			} else {
				console.error(`Unexpected error: ${String(error)}`);
			}
			process.exit(1);
		}
		process.exit(0);
	});

const cycleCmd = program.command("cycle").description("Manage cycles");

cycleCmd
.command("list")
.description("List cycles")
.option("--team <key>")
.option("--active")
.option("--limit <n>", "20")
.action(async (cmd) => {
	const options = cmd.opts();
	const linearClient = client();
	try {
		await listCycles(linearClient, options);
	} catch (error: unknown) {
		if (error instanceof InvalidInputLinearError) {
			console.error(`Invalid input error: ${error.message}`);
		} else if (error instanceof LinearError) {
			console.error(`Linear API error: ${error.message}`);
		} else if (error instanceof Error) {
			console.error(`Unexpected error: ${error.message}`);
		} else {
			console.error(`Unexpected error: ${String(error)}`);
		}
		process.exit(1);
	}
	process.exit(0);
});

issueCmd
	.command("fetch")
	.description("View issue details")
	.argument("[id]", "Issue ID or identifier")
	.action(withErrorHandling(viewIssue));

issueCmd
	.command("search")
	.description("Search issues")
	.argument("<query>", "Search query")
	.option('--team <key>', 'Team key to filter by')
	.option('--state <id>', 'State ID to filter by')
	.option('--labels <ids>', 'Comma-separated label IDs to filter by')
	.option('--limit <n>', 'Number of results to return', '20')
	.option('--after <cursor>', 'Cursor for pagination')
	.action(async (query, cmd) => {
		const options = cmd.opts();
		const linearClient = client();
		try {
			await searchIssues(linearClient, query, options);
		} catch (error: unknown) {
			if (error instanceof InvalidInputLinearError) {
				console.error(`Invalid input error: ${error.message}`);
			} else if (error instanceof LinearError) {
				console.error(`Linear API error: ${error.message}`);
			} else if (error instanceof Error) {
				console.error(`Unexpected error: ${error.message}`);
			} else {
				console.error(`Unexpected error: ${String(error)}`);
			}
			process.exit(1);
		}
		process.exit(0);
	});

const attachmentCmd = program.command("attachment").description("Manage attachments");

attachmentCmd
.command("upload")
.description("Upload attachment to issue")
.argument("<issue-id>")
.argument("<file-path>")
.action(async (issueId, filePath, cmd) => {
	const linearClient = client();
	try {
		await uploadAttachment(linearClient, issueId, filePath);
	} catch (error: unknown) {
		if (error instanceof InvalidInputLinearError) {
			console.error(`Invalid input error: ${error.message}`);
		} else if (error instanceof LinearError) {
			console.error(`Linear API error: ${error.message}`);
		} else if (error instanceof Error) {
			console.error(`Unexpected error: ${error.message}`);
		} else {
			console.error(`Unexpected error: ${String(error)}`);
		}
		process.exit(1);
	}
	process.exit(0);
});

	issueCmd
		.command("create")
		.description("Create a new issue")
		.argument("<title>", "Issue title")
		.option("--description <text>", "Issue description")
		.option("--team <key>", "Team key")
		.option("--assignee <id>", "Assignee user ID")
		.option("--priority <level>", "Priority level (urgent, high, medium, low)")
		.option("--labels <ids>", "Comma-separated label IDs")
		.option("--estimate <points>", "Estimate points")
		.action(async (title, cmd) => {
			const options = cmd.opts();
			const linearClient = client();
			try {
				await createIssue(linearClient, title, options);
			} catch (error: unknown) {
				if (error instanceof InvalidInputLinearError) {
					console.error(`Invalid input error: ${error.message}`);
				} else if (error instanceof LinearError) {
					console.error(`Linear API error: ${error.message}`);
				} else if (error instanceof Error) {
					console.error(`Unexpected error: ${error.message}`);
				} else {
					console.error(`Unexpected error: ${String(error)}`);
				}
				process.exit(1);
			}
			process.exit(0);
		});

	issueCmd
		.command("update")
		.description("Update an issue")
		.argument("<id>", "Issue ID")
		.option("--title <new-title>", "New title")
		.option("--description <new-desc>", "New description")
		.option("--assignee <id>", "Assignee user ID")
		.option("--priority <level>", "Priority level")
		.option("--state <id>", "State ID")
		.option("--add-labels <ids>", "Comma-separated label IDs to add")
		.option("--remove-labels <ids>", "Comma-separated label IDs to remove")
		.option("--due <date>", "Due date")
		.action(async (id, cmd) => {
			const options = cmd.opts();
			const linearClient = client();
			try {
				await updateIssue(linearClient, id, options);
			} catch (error: unknown) {
				if (error instanceof InvalidInputLinearError) {
					console.error(`Invalid input error: ${error.message}`);
				} else if (error instanceof LinearError) {
					console.error(`Linear API error: ${error.message}`);
				} else if (error instanceof Error) {
					console.error(`Unexpected error: ${error.message}`);
				} else {
					console.error(`Unexpected error: ${String(error)}`);
				}
				process.exit(1);
			}
			process.exit(0);
		});

 		issueCmd
 			.command("status")
 			.argument("<id>", "Issue ID")
 			.argument("<state-name-or-id>", "State name or ID")
 			.description("Update issue status to the given state")
 			.action(async (id, stateStr, cmd) => {
 				const linearClient = client();
 				try {
 					const issue = await linearClient.issue(id);
 					if (!issue) throw new Error(`Issue ${id} not found.`);
 					const team = await issue.team;
 					const statesData = await team.workflowStates();
 					let stateId: string;
 					const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
 					if (uuidRegex.test(stateStr)) {
 						stateId = stateStr;
 					} else {
 						const state = statesData.nodes.find(s => s.name.toLowerCase() === stateStr.toLowerCase());
 						if (!state) throw new Error(`State '${stateStr}' not found in team ${team.key}.`);
 						stateId = state.id;
 					}
 					await updateIssue(linearClient, id, { state: stateId });
 				} catch (error: unknown) {
 					if (error instanceof InvalidInputLinearError) {
 						console.error(`Invalid input error: ${error.message}`);
 					} else if (error instanceof LinearError) {
 						console.error(`Linear API error: ${error.message}`);
 					} else if (error instanceof Error) {
 						console.error(`Unexpected error: ${error.message}`);
 					} else {
 						console.error(`Unexpected error: ${String(error)}`);
 					}
 					process.exit(1);
 				}
 				process.exit(0);
 			});

 		await program.parseAsync();
