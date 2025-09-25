import {
	InvalidInputLinearError,
	type LinearClient,
	LinearError,
} from "@linear/sdk";

export const errorHandler = (client: () => LinearClient) => {
	return async (operation: (linearClient: LinearClient) => Promise<void>) => {
		try {
			await operation(client());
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
