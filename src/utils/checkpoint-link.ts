import { sections, workshopRepo } from '@/sections';

// Every checkpoint commit, in course order. Empty commits are left out.
const commits = sections.flatMap((section) =>
  (section.content ?? []).flatMap((block) =>
    block.paragraphs.flatMap((item) =>
      typeof item === 'object' && 'checkpoint' in item && item.commit ? [item.commit] : [],
    ),
  ),
);

// The changes since the previous checkpoint, so a section with many commits
// shows as one diff. The first checkpoint links to the history up to its commit.
export function checkpointLink(commit: string) {
  const previous = commits[commits.indexOf(commit) - 1];
  return previous
    ? `${workshopRepo}/compare/${previous}...${commit}`
    : `${workshopRepo}/commits/${commit}`;
}
