# Linear CLI

The Linear CLI is a command-line interface tool built with Bun and TypeScript for interacting with the Linear issue tracking platform. It's primarily designed for AI agents and automated systems, but humans can use it too—just expect raw, machine-readable outputs like JSON in your terminal. This makes it great for scripting and integration, though it skips fancy formatting for speed and simplicity.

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

All commands output JSON data for easy parsing. Here's a breakdown by category, with brief explanations and examples. Replace placeholders like `<id>` with actual values (e.g., an issue ID like `ENG-123`).

### User Commands
Manage user information in your Linear workspace.

- `linear whoami`: Retrieves details about the currently authenticated user, such as display name and email.  
  *Example:* `linear whoami`

- `linear user list`: Lists all users in the workspace, including their IDs, names, and emails.

- `linear user fetch <id>`: Fetches detailed information for a specific user by their ID.  
  *Example:* `linear user fetch user:abc123`

### Team Commands
Handle teams and their details.

- `linear teams`: Quickly lists all teams in the workspace (shows key and name).  
  *Example:* `linear teams`

- `linear team list`: Lists all teams in the workspace, including keys and names (similar to `teams`).

- `linear team fetch <key>`: Fetches detailed information for a specific team by its key.  
  *Example:* `linear team fetch ENG`

### Label Commands
Work with labels used to categorize issues.

- `linear labels list`: Lists all labels in the workspace, showing names, colors, and descriptions.

### Project Commands
Access project details.

- `linear project fetch <key>`: Fetches information for a specific project by its key.  
  *Example:* `linear project fetch PROJ-1`

### Comment Commands
Create, read, update, and list comments on issues.

- `linear comment fetch <id>`: Retrieves a specific comment by its ID.  
  *Example:* `linear comment fetch comment:def456`

- `linear comment list <issueId>`: Lists all comments on a given issue.  
  *Example:* `linear comment list ENG-123`

- `linear comment create <issueId> <body>`: Creates a new comment on an issue with the provided body text.  
  *Example:* `linear comment create ENG-123 "Great work on this!"`

- `linear comment update <id> <body>`: Updates the body of an existing comment.  
  *Example:* `linear comment update comment:def456 "Updated: Great work on this!"`

### Issue Commands
The core of Linear—manage issues, from listing to creating.

- `linear issue relations <id>`: Retrieves all relations (links) for a specific issue.  
  *Example:* `linear issue relations ENG-123`

- `linear issue list`: Lists issues in the workspace, with basic details like title and status.

- `linear issue fetch <id>`: Fetches full details for a specific issue by ID.  
  *Example:* `linear issue fetch ENG-123`

- `linear issue search <query>`: Searches for issues matching the query string.  
  *Example:* `linear issue search "bug in login"`

- `linear issue create <title> <description>`: Creates a new issue with a title and description.  
  *Example:* `linear issue create "Fix login bug" "Users can't log in on mobile."`

### Attachment Commands
Handle file attachments on issues.

- `linear attachment list <issueId>`: Lists all attachments associated with an issue.  
  *Example:* `linear attachment list ENG-123`

- `linear attachment upload <issueId> <path>`: Uploads a local file as an attachment to an issue.  
  *Example:* `linear attachment upload ENG-123 ./screenshot.png`

### Cycle Commands
Manage planning cycles (sprints or iterations).

- `linear cycle list`: Lists all cycles in the workspace, including names and dates.

### Search Commands
Global search functionality.

- `linear search issues <query>`: Performs a global search for issues across the workspace.  
  *Example:* `linear search issues "urgent bug"`
