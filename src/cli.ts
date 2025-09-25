#!/usr/bin/env bun
import { LinearClient } from "@linear/sdk";
import { Command } from "commander";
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

program.command("me").action(async () => {
	await withErrorHandling(async (linearClient) => {
		const me = await linearClient.viewer;
		console.log(`${me.displayName} <${me.email}>`);
	});
});

const teamCmd = program.command("team").description("Manage teams");

teamCmd
	.command("list")
	.description("List all teams")
	.action(async () => {
		await withErrorHandling(async (linearClient) => {
			const teams = await linearClient.teams();
			for (const team of teams.nodes) {
				console.log(`${team.key}: ${team.name}`);
			}
		});
	});

await program.parseAsync();
