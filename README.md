# Linear CLI

The Linear CLI is a command-line interface tool built with Bun and TypeScript for interacting with the Linear issue tracking platform. It is designed specifically for consumption by AI agents, not human users. All outputs are structured in a machine-readable format (e.g., JSON) to facilitate easy parsing and processing by agents. Every command produces output catered towards agent consumption, with no human-friendly formatting.

## Installation

1. Clone the repository:
   ```
   git clone git@github.com:hmps/linear-cli.git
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

We recommend using [direnv](https://direnv.net/) to manage your environment variables, ensuring LINEAR_API_KEY is only set in the directories where it's needed.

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

The available commands are:

- `linear whoami`: Get current user information.

- `linear teams`: List teams.

- `linear user list`: List users.
- `linear user fetch &lt;id&gt;`: Fetch user.

- `linear labels list`: List labels.

- `linear project fetch &lt;key&gt;`: Fetch project.

- `linear comment fetch &lt;id&gt;`: Fetch comment.
- `linear comment list &lt;issueId&gt;`: List comments.
- `linear comment create &lt;issueId&gt; &lt;body&gt;`: Create comment.
- `linear comment update &lt;id&gt; &lt;body&gt;`: Update comment.

- `linear issue relations &lt;id&gt;`: Get issue relations.
- `linear issue list`: List issues.
- `linear issue fetch &lt;id&gt;`: Fetch issue.
- `linear issue search &lt;query&gt;`: Search issues.
- `linear issue create &lt;title&gt; &lt;description&gt;`: Create issue.

- `linear attachment list &lt;issueId&gt;`: List attachments.
- `linear attachment upload &lt;issueId&gt; &lt;path&gt;`: Upload attachment.

- `linear team list`: List teams.
- `linear team fetch &lt;key&gt;`: Fetch team.

- `linear cycle list`: List cycles.

- `linear search issues &lt;query&gt;`: Search issues globally.
