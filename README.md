# Linear CLI

The Linear CLI is a command-line interface tool built with Bun and TypeScript for interacting with the Linear issue tracking platform. It is designed specifically for consumption by AI agents, not human users. All outputs are structured in a machine-readable format (e.g., JSON) to facilitate easy parsing and processing by agents. Every command produces output catered towards agent consumption, with no human-friendly formatting.

## Installation

1. Clone the repository:
   ```
   git clone <repository-url>
   cd linear-cli
   ```

2. Install dependencies:
   ```
   bun install
   ```

3. Build the project:
   ```
   bun run build
   ```

Before using the CLI, ensure you have set the `LINEAR_API_KEY` environment variable with your Linear API key.

We recommend using direnv to manage this environment variable, ensuring it's only set in the directories where it's needed.

## Development

1. Install dependencies:
   ```
   bun install
   ```

2. Run the CLI in development mode:
   ```
   bun run dev
   ```

3. Lint the code:
   ```
   bun run lint
   ```

4. Build the project:
   ```
   bun run build
   ```

## Commands

The current available commands are:

- `linear me`: Displays information about the current user, including display name and email.

- `linear team list`: Lists all teams in the workspace, showing their key and name.