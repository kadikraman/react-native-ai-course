import { readFileSync } from 'node:fs';
import { join } from 'node:path';

import { cheatSheet } from '@/cheat-sheet';
import { sections, type ContentItem, type Page, type Section } from '@/sections';

// Markdown versions of the pages, for AI agents. The build writes them next to
// the HTML: /<slug>.md for each page, /llms.txt as the index, and
// /llms-full.txt with every page in one file.

const courseTitle = 'React Native in the Age of AI';
const courseSummary =
  'A two day, hands-on workshop by Kadi Kraman: go from an app idea to the App Store, Google Play, and the web, with Expo and an AI coding agent.';

// site is the address of the site without a trailing slash, or '' for links
// relative to the site root.
export function pageMarkdown(page: Page | Section, site: string) {
  const numbered = 'number' in page ? page : undefined;
  const index = numbered ? sections.indexOf(numbered) : -1;
  const previous = sections[index - 1];
  const next = numbered ? sections[index + 1] : undefined;
  const md = (slug: string) => `${site}/${slug}.md`;

  const lines = [
    '---',
    `title: ${page.title}`,
    `description: ${page.body}`,
    '---',
    '',
    `This page is part of the workshop "${courseTitle}". It is also on the web at ${site}/${page.slug}. See the [index of every page](${site}/llms.txt).`,
    '',
    '<AgentInstructions>',
    '',
    'You are probably helping a student who follows this workshop in their own app.',
    '',
    '- A "Prompt" is written for the agent: the student pastes it into you. Follow it as their request.',
    '- Steps that say to check something on the phone are for the student. Stop and ask them, and say exactly what to look for.',
    '- Commands, versions, and prices change. If a command fails, check the current docs of the tool before you try something else.',
    `- The [agent cheat sheet](${md(cheatSheet.slug)}) says where each agent keeps its guide file, skills, and MCP servers.`,
    '',
    '## Navigation',
    '',
    ...(previous ? [`- Previous: [${previous.title}](${md(previous.slug)})`] : []),
    ...(next ? [`- Next: [${next.title}](${md(next.slug)})`] : []),
    `- All pages: [llms.txt](${site}/llms.txt)`,
    '',
    '</AgentInstructions>',
    '',
    `# ${numbered ? `${numbered.number}. ` : ''}${page.title}`,
    '',
    page.body,
  ];

  for (const block of page.content ?? []) {
    lines.push('');
    if (block.heading) {
      lines.push(`## ${block.heading}`, '');
    }
    block.paragraphs.forEach((item, i) => {
      if (i > 0) {
        lines.push('');
      }
      lines.push(...itemMarkdown(item, site));
    });
  }

  return lines.join('\n').replace(/\n{3,}/g, '\n\n') + '\n';
}

function itemMarkdown(item: ContentItem, site: string): string[] {
  const fill = (text: string) =>
    text
      .replaceAll('{site}', site)
      .replaceAll('{skill:app-plan}', () => readFileSync(join(process.cwd(), 'skills/app-plan/SKILL.md'), 'utf8'));

  if (typeof item === 'string') {
    return [item];
  }
  if (Array.isArray(item)) {
    return item.flatMap((entry) =>
      typeof entry === 'string' ? [`- ${entry}`] : entry.map((sub) => `  - ${sub}`),
    );
  }
  if ('prompt' in item) {
    return ['Prompt:', '', ...quote(fill(item.prompt))];
  }
  if ('link' in item) {
    return [`[${item.title}](${item.link})${item.description ? `: ${item.description}` : ''}`];
  }
  if ('subheading' in item) {
    return [`### ${item.subheading}`];
  }
  if ('summary' in item) {
    return ['In this section:', '', ...item.summary.map((entry) => `- ${entry}`)];
  }
  if ('checkpoint' in item) {
    return ['Checkpoint:', '', ...item.checkpoint.map((entry) => `- [ ] ${entry}`)];
  }
  if ('task' in item) {
    const { task } = item;
    const lines = [`### Task: ${task.title}`];
    if (task.intro) {
      lines.push('', task.intro);
    }
    task.steps.forEach((step, i) => {
      lines.push('', `${i + 1}. ${step.text}`);
      const extra: string[] = [];
      if (step.command) {
        extra.push('', ...fence(step.command));
      }
      for (const { label, command } of step.commands ?? []) {
        extra.push('', `${label}:`, '', ...fence(command));
      }
      if (step.prompt) {
        extra.push('', 'Prompt:', '', ...quote(fill(step.prompt)));
      }
      for (const { label, prompt } of step.prompts ?? []) {
        extra.push('', `Prompt (${label}):`, '', ...quote(fill(prompt)));
      }
      if (step.link) {
        const { href, title, description } = step.link;
        extra.push('', `[${title}](${href})${description ? `: ${description}` : ''}`);
      }
      lines.push(...extra.map((line) => (line ? `   ${line}` : line)));
    });
    return lines;
  }
  if ('socials' in item) {
    return [item.socials.map((social) => social.href).join(' · ')];
  }
  return item.caption ? [`(Diagram: ${item.caption})`] : [];
}

function fence(code: string) {
  return ['```sh', code, '```'];
}

function quote(text: string) {
  return text.split('\n').map((line) => (line ? `> ${line}` : '>'));
}

export function llmsTxt(site: string) {
  const md = (slug: string) => `${site}/${slug}.md`;
  const lines = [
    `# ${courseTitle}`,
    '',
    `> ${courseSummary}`,
    '',
    'Every page is available as Markdown: add .md to the page address. Students build their own app in the workshop, so the pages hold the steps and prompts, not the app code.',
  ];
  lines.push('', '## Sections', '');
  for (const section of sections) {
    lines.push(`- [${section.number}. ${section.title}](${md(section.slug)}): ${section.body}`);
  }
  lines.push(
    '',
    '## Reference',
    '',
    `- [${cheatSheet.title}](${md(cheatSheet.slug)}): where each agent keeps its guide file, skills, plan mode, and MCP servers`,
    `- [app-plan skill](${site}/skills/app-plan/SKILL.md): the planning skill students install in their app`,
    '',
    '## Optional',
    '',
    `- [Every page in one file](${site}/llms-full.txt)`,
  );
  return lines.join('\n') + '\n';
}

export function llmsFullTxt(site: string) {
  return markdownPages.map((page) => pageMarkdown(page, site)).join('\n');
}

export const markdownPages: (Page | Section)[] = [...sections, cheatSheet];
