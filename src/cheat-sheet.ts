import type { Page } from '@/sections';

// Facts checked against each agent's own docs on 2026-11-29.
export const cheatSheet: Page = {
  slug: 'agent-cheat-sheet',
  title: 'Agent cheat sheet',
  body: 'The same things, in every agent',
  content: [
    {
      paragraphs: [
        "The prompts in this course work with any agent. What's different is where things live and which keys to press. Find your agent below, and keep this page open in a tab.",
        'I checked all of this on November 29, 2026. Agents change every week, so if a command does not work any more, the docs link under your agent has the current one. Or just ask your agent: it can read its own docs!',
        { subheading: 'What each row means' },
        [
          'Guide file: the file your agent reads at the start of every session. `create-expo-app` writes `AGENTS.md`.',
          'Skills: the folder for project skills, such as the app-plan skill, and how to call one by name.',
          'Plan mode: how to turn it on. Every plan prompt in this course also says "do not change any code yet", so plan mode is optional.',
          'Expo MCP: how to add the Expo MCP server and sign in, for "Your own build".',
          'Screenshots: how to give your agent a picture of your phone screen.',
          'Subagents: whether your agent can hand work to helpers, for the reviews in "Polish your app".',
          'Sessions: how to start fresh, and how to get back to an earlier session.',
        ],
      ],
    },
    {
      heading: 'Claude Code',
      paragraphs: [
        [
          'Guide file: reads `AGENTS.md` when the project has no `CLAUDE.md`. If you have a `CLAUDE.md`, add the line `@AGENTS.md` to it.',
          'Skills: `.claude/skills/<name>/`. Call one with `/name`, such as `/app-plan`.',
          'Plan mode: press `Shift+Tab` until you see plan mode, or type `/plan`.',
          'Expo MCP: `claude mcp add --transport http expo https://mcp.expo.dev/mcp`, then run `/mcp`, pick expo, and sign in in the browser.',
          'Screenshots: paste with `Ctrl+V` (`Alt+V` on Windows), drag the file in, or type its path.',
          'Subagents: yes. Ask for them in your prompt.',
          'Sessions: `/clear` starts fresh. `/resume`, or `claude --continue`, gets back to an earlier one.',
        ],
        {
          link: 'https://code.claude.com/docs',
          title: 'Claude Code docs',
        },
      ],
    },
    {
      heading: 'Codex',
      paragraphs: [
        [
          'Guide file: reads `AGENTS.md`.',
          'Skills: `.agents/skills/<name>/`. Call one with `$name`, such as `$app-plan`, or pick it from `/skills`.',
          'Plan mode: type `/plan`.',
          'Expo MCP: `codex mcp add expo --url https://mcp.expo.dev/mcp`, then `codex mcp login expo`.',
          'Screenshots: paste into the prompt in the terminal. In the app, hold `Shift` while you drag the file in.',
          'Subagents: yes, on by default. Ask for them in your prompt.',
          'Sessions: `/new` starts fresh. `/resume`, or `codex resume --last`, gets back to an earlier one.',
        ],
        {
          link: 'https://learn.chatgpt.com/docs/developer-commands?surface=cli',
          title: 'Codex docs',
        },
      ],
    },
    {
      heading: 'Cursor',
      paragraphs: [
        [
          'Guide file: reads `AGENTS.md`. It also reads rules in `.cursor/rules/`.',
          'Skills: `.agents/skills/<name>/` or `.cursor/skills/<name>/`. It also finds skills in `.claude/skills/`. Type `/` and the name.',
          'Plan mode: press `Shift+Tab`, or pick Plan in the mode picker.',
          'Expo MCP: add `{"mcpServers":{"expo":{"url":"https://mcp.expo.dev/mcp"}}}` to `.cursor/mcp.json`, and follow the sign-in prompt.',
          'Screenshots: paste, or drag the file into the chat.',
          'Subagents: yes, including background subagents.',
          'Sessions: start a new chat in the editor. In the Cursor CLI, `/clear` starts fresh and `/resume` gets back to an earlier one.',
        ],
        {
          link: 'https://cursor.com',
          title: 'Cursor',
        },
      ],
    },
    {
      heading: 'GitHub Copilot in VS Code',
      paragraphs: [
        [
          'Guide file: reads `AGENTS.md`, and `.github/copilot-instructions.md`.',
          'Skills: `.github/skills/<name>/`. Type `/` and pick the skill.',
          'Plan mode: type `/plan`, or pick Plan in the agent picker.',
          'Expo MCP: run MCP: Add Server from the command palette, with `https://mcp.expo.dev/mcp`. Then sign in with Authenticate in the actions of the server.',
          'Screenshots: drag the file onto the chat, or use Add Context, then Screenshot Window.',
          'Subagents: yes. Ask for them in your prompt.',
          'Sessions: the + button starts a new chat. Pick an earlier one from the sessions list.',
          'Copilot CLI, in the terminal: the same guide file, skills in `.github/skills/` or `.agents/skills/`, `Shift+Tab` for plan mode, and `copilot mcp add --transport http expo https://mcp.expo.dev/mcp` with `/mcp auth expo` to sign in.',
        ],
        {
          link: 'https://code.visualstudio.com/docs/agents/overview',
          title: 'Copilot in VS Code docs',
        },
      ],
    },
    {
      heading: 'Gemini CLI',
      paragraphs: [
        [
          'Guide file: reads `GEMINI.md`. To make it read `AGENTS.md`, add `"context": {"fileName": ["AGENTS.md", "GEMINI.md"]}` to its `settings.json`. Or ask Gemini CLI to do it!',
          'Skills: `.agents/skills/<name>/` or `.gemini/skills/<name>/`. Skills turn on by themselves when your prompt needs them. `/skills` lists them.',
          'Plan mode: press `Shift+Tab`, or type `/plan`.',
          'Expo MCP: `gemini mcp add --transport http expo https://mcp.expo.dev/mcp`. The browser opens to sign in when the server needs it, or run `/mcp auth expo`.',
          'Screenshots: paste with `Ctrl+V` (`Cmd+V` on a Mac).',
          'Subagents: yes.',
          'Sessions: `/clear` starts fresh. `/resume`, or `gemini --resume`, gets back to an earlier one.',
        ],
        {
          link: 'https://geminicli.com/docs',
          title: 'Gemini CLI docs',
        },
      ],
    },
    {
      heading: 'Antigravity',
      paragraphs: [
        [
          'Guide file: reads `AGENTS.md` or `GEMINI.md`, and rules in `.agents/rules/`.',
          'Skills: `.agents/skills/<name>/`. Call one with `/name`.',
          'Plan mode: type `/plan`.',
          'Expo MCP: add `{"mcpServers":{"expo":{"serverUrl":"https://mcp.expo.dev/mcp"}}}` to `.agents/mcp_config.json`. Sign in when it asks.',
          'Screenshots: in the CLI, paste with `Ctrl+V`.',
          'Subagents: yes, and `/swarm` runs a team of agents.',
          'Sessions: in the CLI, `/clear` starts fresh. `/resume`, or `agy --continue`, gets back to an earlier one.',
        ],
        {
          link: 'https://antigravity.google/docs',
          title: 'Antigravity docs',
        },
      ],
    },
    {
      heading: 'Grok Build',
      paragraphs: [
        [
          'Guide file: reads `AGENTS.md`. It also reads `CLAUDE.md` and rules in `.grok/rules/`.',
          'Skills: `.grok/skills/<name>/`. It also reads Claude Code skills. Call one with `/name`.',
          'Plan mode: press `Shift+Tab`, or type `/plan`. It blocks file edits, but not terminal commands, until you say yes.',
          'Expo MCP: `grok mcp add --transport http expo https://mcp.expo.dev/mcp`. The browser opens to sign in the first time the agent uses it.',
          'Screenshots: save the screenshot as a file, and give your agent the path.',
          'Subagents: yes.',
          'Sessions: `/new` starts fresh. `/resume`, or `grok -c`, gets back to an earlier one.',
        ],
        {
          link: 'https://docs.x.ai/build/overview',
          title: 'Grok Build docs',
        },
      ],
    },
    {
      heading: 'Another agent?',
      paragraphs: [
        "Most agents now read `AGENTS.md` and Agent Skills, so the course works the same. When a step says something like plan mode or skills folder, ask your agent how it does that. It's a good habit anyway!",
      ],
    },
  ],
};
