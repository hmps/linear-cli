import {
	InvalidInputLinearError,
	type LinearClient,
	LinearError,
} from "@linear/sdk";
import type { Command } from "commander";

export const errorHandler = (client: () => LinearClient) => {
	return (
		operation: (
			linearClient: LinearClient,
			...args: unknown[]
		) => Promise<void>,
	) => {
		return async function (this: Command, ...args: unknown[]) {
			try {
				await operation(client(), ...args);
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
		};
	};
};
