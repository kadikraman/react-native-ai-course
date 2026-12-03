/// <reference types="node" />
// Writes the Markdown versions of the pages into dist/, after `expo export`.
// Links use the deployed site; set SITE_URL to build for another address.
// Run it from the project root.
import { writeFileSync } from 'node:fs';
import { join } from 'node:path';

import { llmsFullTxt, llmsTxt, markdownPages, pageMarkdown } from '@/utils/markdown';

const site = (process.env.SITE_URL || 'https://react-native-ai-course.expo.app').replace(/\/$/, '');
const dist = join(process.cwd(), 'dist');

for (const page of markdownPages) {
  writeFileSync(join(dist, `${page.slug}.md`), pageMarkdown(page, site));
}
writeFileSync(join(dist, 'llms.txt'), llmsTxt(site));
writeFileSync(join(dist, 'llms-full.txt'), llmsFullTxt(site));
console.log(`Wrote ${markdownPages.length} Markdown pages, llms.txt and llms-full.txt`);
