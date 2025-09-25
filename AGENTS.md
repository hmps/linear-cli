## Agent Consumption Guidelines

This Linear CLI is designed exclusively for consumption by AI agents and automated systems, not for direct human interaction. All command outputs are structured for machine readability, prioritizing parseable formats such as JSON over human-friendly displays. This ensures seamless integration into agent workflows, where every response can be programmatically processed without additional parsing overhead.

When developing, extending, or maintaining this CLI, follow the Bun policies detailed above. These guidelines optimize for agent-driven development, emphasizing performance, simplicity, and compatibility with automated environments. Avoid introducing human-centric features like colored output or interactive prompts unless explicitly required for agent simulation.

# Development
To run the cli for testing, use `bun run src/cli.ts`.

# File structure
- `src/cli.ts`: Main CLI entrypoint.
- `src/actions`: Actions for each command.
- `src/with-error-handling.ts`: Error handling middleware.
