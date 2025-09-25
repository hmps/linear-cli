# Plan for Linear CLI Enhancements

This plan outlines the key methods and actions to add to the Linear CLI, based on an analysis of the Linear SDK TypeScript definitions. The CLI is designed exclusively for AI agents and automated systems, emphasizing machine-readable outputs (primarily JSON) for seamless integration into workflows. All commands should prioritize parseable formats over human-friendly displays, avoid interactive prompts unless simulating agent behavior, and adhere to Bun policies (e.g., use `bun install`, `bun test`).

The focus is on reliable issue management, as issues are central to Linear workflows. Additional commands will cover related entities like comments, teams, projects, cycles, and users to enable comprehensive agent interactions. Commands should support authentication via API keys (from `ApiKey` type) and handle pagination via `Connection` types for large datasets.

## 1. Authentication and Setup
- [x] `linear whoami`: Fetch current user and organization details (`UserQuery`, `OrganizationQuery`). Output: JSON with user ID, name, teams, etc.
- [x] `linear teams`: List accessible teams (`TeamsQuery`). Output: JSON array of teams with keys, names, and IDs.

## 2. Issue Management (Core Priority)
Issues are the primary entity (`Issue` type). Commands should support fetching by ID, searching, creating, updating (including status changes), and archiving. Use `IssuesQuery`, `IssueQuery`, `IssueSearchQuery` for queries; mutations like `CreateIssueMutation`, `UpdateIssueMutation`, `ArchiveIssueMutation`.

- [x] `linear issue fetch <id>`: Fetch a single issue by ID. Include relations (assignee, labels, cycle, project, comments via subqueries). Output: JSON with full issue object, including history (`IssueHistoryQuery`) and attachments (`AttachmentsQuery`).
- [x] `linear issue search <query> [--team <key>] [--state <id>] [--labels <ids>] [--limit <n>] [--after <cursor>]`: Search issues with filters (title, description, labels, team, cycle, priority). Supports pagination via cursors from `PageInfo`. Output: JSON with `totalCount`, `nodes` array, and `pageInfo`.
- [x] `linear issue list [--team <key>] [--cycle <id>] [--project <id>] [--archived] [--limit <n>]`: List issues with optional filters. Bias towards active/unarchived. Output: Paginated JSON similar to search.
- [x] `linear issue create <title> [--description <text>] [--team <key>] [--assignee <id>] [--priority <level>] [--labels <ids>] [--estimate <points>]`: Create a new issue. Auto-assign to team if specified. Output: JSON with created issue ID and identifier.
- [x] `linear issue update <id> [--title <new>] [--description <new>] [--assignee <id>] [--priority <level>] [--state <id>] [--labels add/remove <ids>] [--due <date>]`: Update issue fields, including status change (via `stateId` from `WorkflowState`). For status updates, alias as `linear issue status <id> <state-name-or-id>`. Output: JSON with updated issue.
- [x] `linear issue relations <id> [--type <relation-type>]`: Fetch related issues (`IssueRelationsQuery`). Output: JSON array of relations.

Reliability: All fetch/list/search commands should include error handling for rate limits (`RateLimitStatusQuery`) and retries. Use `IssueSearchPayload` for semantic search if query is natural language.

## 3. Comment Management
Comments are tied to issues (`Comment` type, via `CommentsQuery`). Essential for agent collaboration.

- [x] `linear comment fetch <id>`: Fetch single comment with body, author, reactions. Output: JSON comment object.
- [x] `linear comment list <issue-id> [--parent <id>] [--limit <n>]`: List comments on an issue, supporting threading (children via `ChildrenQuery`). Output: Paginated JSON array.
- [x] `linear comment create <issue-id> <body> [--parent <id>]`: Create a comment (or reply). Supports Markdown body. Output: JSON with created comment ID.
- [x] `linear comment update <id> <new-body>`: Edit comment. Output: JSON updated comment.

## 5. Team and Project Management
To contextualize issues.

- [x] `linear team fetch <key>`: Fetch team details (`TeamQuery`), including cycles (`CyclesQuery`), projects (`ProjectsQuery`), labels (`IssueLabelsQuery`).
- [x] `linear project fetch <id>`: Fetch project (`ProjectQuery`), including issues, milestones (`ProjectMilestonesQuery`), updates (`ProjectUpdatesQuery`).
- [x] `linear project issues <id> [--cycle <id>]`: List issues in a project.
- [x] `linear cycle list [--team <key>] [--active]`: List cycles (`CyclesQuery`), with issue counts and scopes.
- [x] `linear labels list [--team <key>]`: List issue labels (`IssueLabelsQuery`). Output: JSON with colors, names.

## 6. User and Assignee Management
- [x] `linear user fetch <id-or-email>`: Fetch user (`UserQuery`), including assigned issues (`AssignedIssuesQuery`).
- [x] `linear users list [--team <key>]`: List team members. Output: JSON array for assignee selection.

## 7. Search and Discovery
Beyond issues:
- [x] `linear search issues <query>`: Global issue search (`SearchIssuesQuery`).
- [x] `linear search documents <query>`: Document search (`SearchDocumentsQuery`).

## 9. Attachments and Files
- [x] `linear attachment upload <issue-id> <file-path>`: Upload file/attachment (`FileUploadMutation`). Output: JSON with URL.
- [x] `linear attachment list <issue-id>`: List attachments (`AttachmentsQuery`).


## Implementation Priorities
1. [x] **Phase 1 (Core)**: Authentication, issue fetch/search/create/update, comment create/fetch.
2. [x] **Phase 2**: Status updates, team/project listing, notifications.
3. [x] **Phase 3**: Advanced search, attachments, webhooks.

## Output Standards
- All outputs: JSON by default (`--format json`). No colors or tables unless `--human` flag (for debugging).
- Errors: JSON with `error` field and message.
- Pagination: Support `--first <n>`, `--after <cursor>`; output includes `pageInfo`.
- Testing: Use `bun test` with mocks for SDK calls. Cover edge cases like archived entities, rate limits.

## Dependencies
- Use `@linear/sdk` for all API interactions.
- Handle `LinearConnection` for paginated responses.
- Ensure compatibility with Bun (no Node-specific code).

This plan provides a solid foundation for agent-driven Linear interactions, starting with issue-centric workflows and expanding to ecosystem management.
