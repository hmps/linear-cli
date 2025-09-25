#!/usr/bin/env bun
import { LinearClient } from "@linear/sdk";
import { Command } from "commander";
import { searchIssues } from "@/actions/issue/search";
import { viewIssue } from "@/actions/issue/view";
import { teamList } from "@/actions/team/list";
import { me } from "@/actions/user/me";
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

program.command("me").action(withErrorHandling(me));

const teamCmd = program.command("team").description("Manage teams");

teamCmd
	.command("list")
	.description("List all teams")
	.action(withErrorHandling(teamList));

const issueCmd = program.command("issue").description("Manage issues");

issueCmd
	.command("view")
	.description("View issue details")
	.argument("[id]", "Issue ID or identifier")
	.action(withErrorHandling(viewIssue));

issueCmd
	.command("search")
	.description("Search issues")
	.argument("<query>", "Search query")
	.action(withErrorHandling(searchIssues));

await program.parseAsync();
