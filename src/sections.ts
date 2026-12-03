import type { IllustrationName } from '@/components/illustration';

export type DiagramName =
  'code-timeline' | 'app-gallery' | 'expo-stack' | 'framework-paths' | 'model-roles' | 'share-your-app' | 'store-tiers';

// One piece of a content block, shown in order:
// - a string is a paragraph, which can hold links written as [text](url)
// - an array is a bullet list. An array inside it, right after an item, is a
//   second level list under that item
// - { prompt } is a prompt to copy into an agent
// - { link, title } is a full width link card
// - { diagram } is a full width diagram, with an optional caption
// - { subheading } is a heading one level under the block heading
// - { summary } lists what a section covers, at its start
// - { checkpoint } lists where a student should be, at the end of a section
// - { socials } is a row of icon links to social profiles
// - { task } is something the student does, in numbered steps
export type ListItem = string | string[];

export type TaskStep = {
  text: string;
  // One optional extra under the step text.
  command?: string;
  // Several commands with a label each, such as one per agent.
  commands?: { label: string; command: string }[];
  prompt?: string;
  // One prompt with versions to pick from, such as one per platform.
  prompts?: { label: string; prompt: string }[];
  link?: { href: string; title: string; description?: string };
};

export type TaskContent = {
  // A stable id, used to remember on the device that the task is done.
  id: string;
  title: string;
  intro?: string;
  steps: TaskStep[];
};

export type SocialNetwork = 'github' | 'x' | 'bluesky' | 'instagram';
export type Social = { network: SocialNetwork; href: string };

export type ContentItem =
  | string
  | ListItem[]
  | { prompt: string }
  | { link: string; title: string; description?: string }
  | { diagram: DiagramName; caption?: string }
  | { subheading: string }
  | { summary: string[] }
  // commit is the full SHA of the workshop app at the end of the section. The
  // link compares it with the previous checkpoint. Leave it out for a section
  // with no app changes. repo links to the workshop app repo instead.
  | { checkpoint: string[]; commit?: string; repo?: boolean }
  | { task: TaskContent }
  | { socials: Social[] };

export type ContentBlock = {
  // A block without a heading follows on from the section intro.
  heading?: string;
  paragraphs: ContentItem[];
};

// A page with content blocks. Sections are pages with a number and an
// illustration; other pages, such as the agent cheat sheet, have neither.
export type Page = {
  slug: string;
  title: string;
  body: string;
  content?: ContentBlock[];
};

export type Section = Page & {
  number: number;
  illustration: IllustrationName;
  illustrationLabel: string;
};

// The GitHub repo of the app we build in the workshop. Checkpoints link here.
export const workshopRepo = 'https://github.com/kadikraman/react-native-ai-course-app';

export const sections: Section[] = [
  {
    slug: 'welcome',
    number: 1,
    title: 'Welcome!',
    body: 'Introductions and course plan',
    illustration: 'future',
    illustrationLabel: 'A phone on the horizon at sunrise',
    content: [
      {
        paragraphs: [
          "Hi! I'm Kadi 👋.",
          'I work at [Expo](https://expo.dev) as a Developer, Engineering Manager for the Dev Success team.',
          'I have been building with React Native since 2015.',
          'This is my fourth React Native course on Master.dev, and my first course created with AI in mind.',
          'Unlike past workshops, which were largely focused on the intricacies of code and exactly how React translated to React Native, this course is focused on **building** and -  if you\'re interested in going all the way - **shipping**.',
          {
            socials: [
              { network: 'github', href: 'https://github.com/kadikraman' },
              { network: 'x', href: 'https://x.com/kadikraman' },
              { network: 'bluesky', href: 'https://bsky.app/profile/kadi.bsky.social' },
              { network: 'instagram', href: 'https://www.instagram.com/kadi.dev' },
            ],
          },
        ],
      },
      {
        heading: 'About the course',
        paragraphs: [
          'My previous courses were mostly typing along with me, if I was to put a number on it:',
          ['80% live coding', '20% explaining things'],
          'I always wished there was MORE time so I could explain more things. This course is a chance to do just that.',
          'In this course, we can focus more on everything else:',
          [
            '20% the fundamentals',
            '20% design',
            '20% finding solutions with AI',
            '20% building and deploying',
            '20% store presence',
          ],
          'All of my workshops have had a course website, for this one we\'ll try something new though. I\'ll make the course website open source after the live workshop.',
          "Once it's public, if you or your agent find a problem, have a question, or notice something out of date, let me know with an issue or a pull request, and we'll get it updated.",
          {
            link: 'https://github.com/kadikraman/react-native-ai-course',
            title: 'Course website on GitHub',
            description: 'Open an issue or a pull request if something is out of date or unclear',
          },
        ],
      },
      {
        heading: 'Learn by doing',
        paragraphs: [
          'In this course we start with an idea and build something you could use daily.',
          'I recommend following along with the app I\'m building (I\'ll commit and push to an example repo as I go), then _separately_ create another repo and work on your own idea in parallel using the learnings from the workshop.',
          'These are some of the apps I built for myself this year:',
          { diagram: 'app-gallery' },
        ],
      },
      {
        heading: 'Why React Native?',
        paragraphs: [
          'Ok, so why do we even bother building with React Native when an agent can write the code for you in any language or framework?',
          [
            "React Native is an established (10+ years old), production-tested framework, with years of libraries, docs and patterns behind it.",
            'One codebase is much more token efficient than two or more. Your agent builds each feature once, for every platform.',
            "You won't have to re-invent the wheel. There's a library for most things you'll need.",
            "You get things the native platforms don't (currently) support, like over-the-air (OTA) updates.",
          ],
          "But will we always build apps with React Native? Perhaps not! Code is cheap and everyone is experimenting. There's certainly a place for React Native right now, and all that community work and those established patterns aren't going anywhere.",
          "Lots of people are working on making React Native and Expo faster and better to use with agents.",
        ],
      },
      {
        heading: 'Why Expo?',
        paragraphs: [
          'The Expo SDK is the most popular React Native framework, this is what the majority of React Native apps use as an add-on to make shipping apps possible. A framework is needed because React Native on its own is just scaffolding - a lot is needed to go from scaffolding to a full on house, and Expo provides the ready-made solutions for it.',
          { diagram: 'expo-stack' },
          "Lots of people are working on making React Native and Expo faster and better to use with agents. That doesn't mean there will never be alternatives. For example, here's Exact, a currently pre-alpha, agent first framework that our CEO came up with:",
          {
            link: 'https://github.com/expo/exact',
            title: 'Exact',
            description: 'An agent native framework for web, iOS, Android and more',
          },
          "There's no telling what the framework of the future will be. Expo is already expanding beyond React Native. So for this workshop while I will talk about React Native and show and explain React Native code, a lot of the ideas in this workshop don't depend on the framework at all: they're about building apps for iOS, Android, and the web.",
          { diagram: 'framework-paths' },
        ],
      },
      {
        heading: "Components you'll see in this course",
        paragraphs: [
          'Here are some of the course components you\'ll see on nearly every page:',
          { subheading: 'In this section' },
          'Every section (well, apart from this one) starts with a quick summary of what we cover in it. This is so you can see what the section is about without reading all of it:',
          {
            summary: [
              'About me and the course',
              'Why React Native?',
              'Learn by doing',
              "Components you'll see in this course",
            ],
          },
          { subheading: 'Prompts to copy directly' },
          'Building with AI is non-deterministic, so we will not all get 100% the same results.',
          'But I include the prompts I\'ll (most likely) use so you can hopefully get results close to mine:',
          {
            prompt:
              'Explain how this project is structured, one folder at a time. Keep each explanation to two sentences.',
          },
          { subheading: 'Links to resources' },
          'Web pages relevant to the chapter, for reference or action:',
          {
            link: 'https://docs.expo.dev',
            title: 'Expo documentation',
            description: 'Guides and API reference the Expo SDK and Services',
          },
          { subheading: 'Tasks to do yourself' },
          "These sections are to make it clear when you need to do something, not just watch/listen.",
          "They might include a prompt, some setup actions on a website, downloading something, running an app on your phone etc.",
          'They include a "mark as done" button (saved in local storage) so you can keep track of which ones you\'ve done.',
          {
            task: {
              id: 'welcome-run-the-app',
              title: 'Run the app on your phone',
              intro:
                'Start your project, make one change with your agent, and see it on your own device.',
              steps: [
                {
                  text: 'Start the development server in your project folder.',
                  command: 'npx expo start',
                },
                {
                  text: 'Ask your agent to add a welcome message to the first screen.',
                  prompt: 'Add a welcome message to the home screen that greets the user by name.',
                },
                {
                  text: 'Scan the QR code with Expo Go. If you get stuck, read the guide.',
                  link: {
                    href: 'https://docs.expo.dev/get-started/set-up-your-environment/',
                    title: 'Expo Go',
                    description: 'Open your project on a real device',
                  },
                },
              ],
            },
          },
          { subheading: 'Checkpoint' },
          "A quick sanity check at the end of each lesson on what we just covered",
          "I'll commit my changes and push them to a public repo so it will include the checkpoint commit from the state of my project.",
          {
            repo: true,
            checkpoint: [
              'You know who I am and how this course works',
              "You have an idea for an app you'd use every day",
            ],
          },
          { subheading: 'Footer' },
          "And finally at the end of each page we'll have a little button to mark it as done, and an arrow to move on to the next one!"
        ],
      },
    ],
  },
  {
    slug: 'your-ai-setup',
    number: 2,
    title: 'Your AI setup',
    body: 'The tools you need to build your app',
    illustration: 'toolkit',
    illustrationLabel: 'A toolbox with skill cards, a terminal and a plug',
    content: [
      {
        paragraphs: [
          {
            summary: ['Install the basics', 'Pick your agent', 'Skills'],
          },
        ],
      },
      {
        heading: 'Install the basics',
        paragraphs: [
          'For starters, you\'ll need git and Node. If you work with JavaScript, you probably have these already in which case check the versions and move on.',
          {
            task: {
              id: 'install-the-basics',
              title: 'Install Node.js and git',
              intro: 'Check what you have, and install anything that is missing or too old.',
              steps: [
                {
                  text: 'Check your Node.js version. You\'ll want a Long-term support (LTS) version, which is always an even number: 24 or newer. The newest LTS is 26.',
                  command: 'node --version',
                },
                {
                  text: 'If Node.js is missing or too old, install it with a version manager. It lets you switch Node.js versions later, without installing them by hand. These are the commands that nodejs.org gives.',
                  commands: [
                    {
                      label: 'Mac and Linux (nvm)',
                      command:
                        'curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.41.0/install.sh | bash\n\\. "$HOME/.nvm/nvm.sh"\nnvm install 26',
                    },
                    {
                      label: 'Windows (fnm, in PowerShell)',
                      command:
                        'winget install Schniz.fnm\nfnm env --use-on-cd --shell powershell | Out-String | Invoke-Expression\nfnm install --use 26',
                    },
                  ],
                  link: {
                    href: 'https://nodejs.org/en/download',
                    title: 'Download Node.js',
                    description: 'Every install option, for every computer',
                  },
                },
                {
                  text: 'Check that git is installed.',
                  command: 'git --version',
                },
                {
                  text: 'If the command is not found, install git for your computer. On Windows, you can also download the installer from git-scm.com.',
                  commands: [
                    { label: 'Mac', command: 'xcode-select --install' },
                    { label: 'Windows', command: 'winget install --id Git.Git -e --source winget' },
                    { label: 'Ubuntu and Debian', command: 'sudo apt-get install git' },
                    { label: 'Fedora', command: 'sudo dnf install git' },
                  ],
                  link: {
                    href: 'https://git-scm.com/downloads',
                    title: 'Download git',
                    description: 'For Windows, Mac, and Linux',
                  },
                },
              ],
            },
          },
          "Later in the course, you'll run your app on your computer, in an iOS Simulator or an Android emulator. Both need a big download, so start it now and let it run in the background while we go on.",
          {
            task: {
              id: 'start-the-big-download',
              title: 'Start the big download',
              intro: 'Pick iOS, Android, or both. Check that you have plenty of free disk space first.',
              steps: [
                {
                  text: 'iOS Simulator (Mac only): open the Mac App Store, search for Xcode, and click Install. This is the full Xcode app, not the command line tools from `xcode-select --install`.',
                  link: {
                    href: 'https://apps.apple.com/app/xcode/id497799835',
                    title: 'Xcode on the Mac App Store',
                    description: 'Apple\'s tools for building iOS apps',
                  },
                },
                {
                  text: 'When Xcode is installed, open it, go to **Settings > Components**, and click **Get** next to iOS. This downloads the iOS Simulator, and it is big too.',
                },
                {
                  text: 'Android emulator (any computer): download Android Studio, open it, and pick the **Standard** install type in the setup wizard. The wizard downloads the Android SDK.',
                  link: {
                    href: 'https://developer.android.com/studio',
                    title: 'Download Android Studio',
                    description: 'For Windows, Mac, and Linux',
                  },
                },
                {
                  text: "That's all for now. We'll finish the setup in Green pastures, when we run the app on your computer.",
                },
              ],
            },
          },
        ],
      },
      {
        heading: 'Pick your agent',
        paragraphs: [
          "To follow along, you'll need an agent. There are plenty of options, and the list grows daily.",
          "The main requirement for this course is that you run the agent locally on your computer, so it has access to your filesystem.",
          "Some of the more popular options for engineers are Claude Code and Codex.",
          "Use whichever you have access to. I will be using Claude Code.",
          [
            '[Claude Code](https://claude.com/claude-code), from Anthropic',
            '[Codex](https://openai.com/codex/), from OpenAI',
            '[Cursor](https://cursor.com), an editor built around agents',
            '[GitHub Copilot](https://github.com/features/copilot), in VS Code and on GitHub',
            '[Antigravity](https://antigravity.google) and [Gemini CLI](https://geminicli.com), from Google',
            '[Grok Build](https://x.ai), from xAI',
          ],
          'While any of them works for this course, agents do name their features a bit differently, so when a step uses a feature your agent does not have, the step says what to do instead. The [agent cheat sheet](/agent-cheat-sheet) has the folders and keys for each agent.',
          'The agent\'s model is the brain behind it. Most agents let you pick one. Bigger models are usually better at hard work, but slower and more expensive. I suggest doing some research on what model is best for which tasks based on what is available to you. When in doubt, start with the default your agent picks.',
          "I will be using Claude Opus 5.5, on medium effort thoughout. This is a good option at this point of time (December 2026) but feel free to use whatever seems appropriate.",
        ],
      },
      {
        heading: 'Skills',
        paragraphs: [
          'AI models is trained on data up to a certain point in time. But things change, the original knowledge might be incomplete or outdated, or there are knowledge gaps on how to do thing "just the way you like" - like your style of writing commit messaged, folder layout or planning new features.',
          'Agent skills are a way to fill this gap. You can write your own skills, or have agents write them for you based on your istructions. You can also use skills created by others.',
          'For building React Native apps with React Native and Expo, we\'ll want to start with the Expo skills. They cover Expo Router, EAS, SDK upgrades, and more.',
          {
            task: {
              id: 'install-expo-skills',
              title: 'Install the Expo skills',
              intro: 'Add the Expo skills to your agent, then check that it can see them.',
              steps: [
                {
                  text: 'Install the Expo skills. Run the command for your agent.',
                  commands: [
                    {
                      label: 'Claude Code',
                      command: 'claude plugin install expo@claude-plugins-official',
                    },
                    { label: 'Codex', command: 'codex plugin add expo2@openai-curated-remote' },
                    { label: 'Grok Build', command: 'grok plugin install expo --trust' },
                    {
                      label: 'Antigravity',
                      command:
                        'agy plugin install https://github.com/expo/skills/tree/main/plugins/expo',
                    },
                    {
                      label: 'Cursor, GitHub Copilot, Gemini CLI and other agents',
                      command: "npx skills@latest add expo/skills --skill '*' -g",
                    },
                  ],
                  link: {
                    href: 'https://docs.expo.dev/skills/',
                    title: 'Expo skills',
                    description: 'The current install command for each agent',
                  },
                },
                {
                  text: 'Restart your agent, so it picks up the new skills. In a terminal, quit the agent and start it again. In an editor, reload the window or start a new chat.',
                },
                {
                  text: 'Ask your agent what it knows about Expo now.',
                  prompt: 'Which Expo skills do you have? Give me a one line summary of each.',
                },
              ],
            },
          },
          "While you _can_ tell your agent to use a skill explicitly, you generally don't. It'll pick up the right skill from context and the skill's description.",
          "Skills can be global (accessible for all sessions from any folder) or local (only for the current project).",
          "The expo skills we just installed are global, we'll see local skills in action in the next section."
        ],
      },
    ],
  },
  {
    slug: 'green-pastures',
    number: 3,
    title: 'Green pastures',
    body: 'Start a new project',
    illustration: 'build',
    illustrationLabel: 'A lightbulb with a path to a phone with an app on it',
    content: [
      {
        paragraphs: [
          {
            summary: [
              'Create your app',
              'Add the planning skill',
              'Plan everything and record your decisions',
              'Build your first feature',
              'Add some delight',
            ],
          },
        ],
      },
      {
        heading: 'Create your app',
        paragraphs: [
          "Let's start by creating a project with an expo template. `create-expo-app` makes an Expo project with the usual suspects all set up: navigation, typescript, agent instructions etc.",
          {
            task: {
              id: 'start-project-folder',
              title: 'Create your app',
              intro: 'Create the project, open your agent in it, and add to its guide.',
              steps: [
                {
                  text: 'In a terminal, go to the folder where you keep your projects, and create the app. Pick any name you like!',
                  command: 'npx create-expo-app@latest my-home-app',
                },
                {
                  text: 'Go into the new folder, and open your agent there.',
                  command: 'cd my-home-app',
                },
                {
                  text: 'Ask your agent to add to the agents guide. `AGENTS.md` is the file your agent reads at the start of every session, and `create-expo-app` already wrote the Expo part. If your agent reads a different file, such as `GEMINI.md`, ask it to point that file to `AGENTS.md`.',
                  prompt:
                    "Update the AGENTS.md file in this project. Keep everything that is already in it, and add: one line at the top on what the app is (a home superapp that starts as a shopping list and grows into everything a household needs), a line that says: when a step needs a check on the phone, stop and ask me to do it, and say exactly what to look for, and do not start a simulator or emulator unless I ask, a line that says: do not start the dev server (npx expo start) unless I ask, because I run it myself in my own terminal so I can scan the QR code, a line that says: commit after each plan step whose checks pass, and a section for conventions that we'll fill in as we go. If your agent reads a different instructions file, make it point to AGENTS.md.",
                  link: {
                    href: 'https://agents.md',
                    title: 'AGENTS.md',
                    description: 'The open format for guiding coding agents',
                  },
                },
              ],
            },
          },
        ],
      },
      {
        heading: 'Add the planning skill',
        paragraphs: [
          "Next up, we'll plan the app before writing any code. I've made a skill for this, called `app-plan`. It turns your idea into a plan, checks the docs for the risky parts first, and writes down every decision it makes along the way.",
          "Let's add it to your project folder, so your agent can use it.",
          {
            task: {
              id: 'add-app-plan-skill',
              title: 'Add the app-plan skill',
              intro:
                'Ask your agent to download the skill into your project, then check that it can see it.',
              steps: [
                {
                  text: 'In your project folder, ask your agent to add the skill. Every agent keeps skills in its own folder, so the prompt asks it to check. The [agent cheat sheet](/agent-cheat-sheet) lists them too. If your agent cannot download files, use the prompt with the skill pasted in.',
                  prompts: [
                    {
                      label: 'Download it',
                      prompt:
                        'Download {site}/skills/app-plan/SKILL.md and save it in this project as a skill called app-plan, in the folder where you read project skills. Check your own docs for that folder, and tell me the path you used. If you do not support skills, save it as docs/app-plan.md instead, and add a line to AGENTS.md: when I ask for a plan, follow docs/app-plan.md.',
                    },
                    {
                      label: 'Paste it in',
                      prompt:
                        'Save the skill below in this project as a skill called app-plan, in the folder where you read project skills. Keep the text exactly as it is. Check your own docs for that folder, and tell me the path you used. If you do not support skills, save it as docs/app-plan.md instead, and add a line to AGENTS.md: when I ask for a plan, follow docs/app-plan.md.\n\n{skill:app-plan}',
                    },
                  ],
                },
                {
                  text: 'Restart your agent, so it picks up the new skill.',
                },
                {
                  text: 'Ask your agent which skills it has in this project. You should see `app-plan` in the list.',
                  prompt: 'Which skills do you have in this project?',
                },
              ],
            },
          },
        ],
      },
      {
        heading: 'Plan everything and record your decisions',
        paragraphs: [
          "You've heard of plan mode: many agents have it. Plan mode is read only, so the agent only makes a plan, and doesn't change any files.",
          'The app-plan skill is a little bit different: it records decisions as you go. Some agents let you call a skill by name, such as `/app-plan` in Claude Code, but every agent picks it up when your prompt says `Make a plan for...`.',
          {
            task: {
              id: 'plan-the-shopping-list',
              title: 'Plan your first feature',
              intro: 'Use the app-plan skill to plan the shopping list.',
              steps: [
                {
                  text: 'If your agent has a plan mode, turn it on. The [agent cheat sheet](/agent-cheat-sheet) says how. If it does not, that is fine: the prompt asks it not to change any code yet.',
                },
                {
                  text: 'Ask your agent for a plan.',
                  prompt:
                    'I want to build a home superapp for my household with this Expo app. I want to add more features as I go, but to begin with I want a shopping list. Make a plan for my shopping list. Keep the first version to only these features: add an item, tick it off, and remove it. The list must still be there after I close the app and open it again. Use the Expo SDK that this project already has, so it runs in Expo Go from the app stores. Do not change any code yet: stop after you write the plan and the decisions.',
                },
                {
                  text: 'Answer the questions your agent asks. Then read the plan: does "done" describe something you can check on your phone? Does each decision say why the other options lost?',
                },
                {
                  text: 'When you are happy with the plan, say yes. Your agent writes the plan and the decisions into `docs/`, and stops there. Building is the next task.',
                },
              ],
            },
          },
        ],
      },
      {
        heading: 'Build your first feature',
        paragraphs: [
          "You've got a plan, so now it's time for the fun part! First get the starter app running on your own phone with Expo Go, then hand the plan to your agent and let it build.",
          {
            task: {
              id: 'build-the-first-feature',
              title: 'Build it and run it on your phone',
              intro: 'Install Expo Go, open the starter app on your phone, then build the plan.',
              steps: [
                {
                  text: 'On an iPhone, install Expo Go from the App Store.',
                  link: {
                    href: 'https://apps.apple.com/app/expo-go/id982107779',
                    title: 'Expo Go on the App Store',
                    description: 'For iPhone and iPad',
                  },
                },
                {
                  text: 'On an Android phone, install Expo Go from Google Play.',
                  link: {
                    href: 'https://play.google.com/store/apps/details?id=host.exp.exponent',
                    title: 'Expo Go on Google Play',
                    description: 'For Android phones and tablets',
                  },
                },
                {
                  text: 'Start the development server in your project folder, and scan the QR code. On iPhone, use the Camera app. On Android, use Expo Go. You should see the starter app that create-expo-app made. Leave this terminal running.',
                  command: 'npx expo start',
                },
                {
                  text: 'Phone and computer on different networks, such as a work Wi-Fi that blocks it? Stop the server, and start it with a tunnel instead.',
                  command: 'npx expo start --tunnel',
                },
                {
                  text: 'Now ask your agent to build the plan. It stops and asks you whenever a step needs a check on your phone.',
                  prompt:
                    'Build the plan in docs/plans/. Work through the steps in order. My dev server is running and the app is open in Expo Go on my phone. When a step needs a check on the phone, stop, tell me exactly what to do and what I should see, and wait for my answer. Tick off a step only when its checks pass.',
                },
              ],
            },
          },
          'The App Store and Google Play have Expo Go for the latest Expo SDK, and `create-expo-app` makes a project with the latest SDK, so they match. If you ever see "Project is incompatible with this version of Expo Go", read [the Expo Go version guide](https://docs.expo.dev/troubleshooting/expo-go-version-mismatch/). [expo.dev/go](https://expo.dev/go) also has Expo Go for the iOS Simulator and the Android Emulator.',
          {
            link: 'https://expo.dev/go',
            title: 'Install Expo Go',
            description: 'Expo Go for every device, and for older SDK versions',
          },
          'Another bonus: you can run your app on your computer too. An iOS Simulator needs a Mac with Xcode. An Android emulator works on any computer, with Android Studio.',
          {
            task: {
              id: 'run-on-your-computer',
              title: 'Run your app on your computer',
              intro: 'Set up a simulator or an emulator with your agent, and open your app in it.',
              steps: [
                {
                  text: 'Pick your setup, and ask your agent to walk you through the Expo guide. Some steps, such as installing Xcode or Android Studio, are for you to do. If you started the big download in Your AI setup, those steps are already done or on their way.',
                  prompts: [
                    {
                      label: 'iOS Simulator (Mac only)',
                      prompt:
                        'Use the guide at https://docs.expo.dev/get-started/set-up-your-environment/?platform=ios&device=simulated&mode=expo-go to set up my environment. Do the steps you can do yourself, tell me exactly what to do for the rest, and check each step before we move on.',
                    },
                    {
                      label: 'Android emulator',
                      prompt:
                        'Use the guide at https://docs.expo.dev/get-started/set-up-your-environment/?platform=android&device=simulated&mode=expo-go to set up my environment. Do the steps you can do yourself, tell me exactly what to do for the rest, and check each step before we move on.',
                    },
                  ],
                },
                {
                  text: 'In the terminal where `npx expo start` is running, press `i` for the iOS Simulator or `a` for the Android emulator. Expo CLI installs the right version of Expo Go for you.',
                },
              ],
            },
          },
          {
            link: 'https://docs.expo.dev/workflow/ios-simulator/',
            title: 'iOS Simulator',
            description: 'Set up Xcode and a simulator on your Mac',
          },
          {
            link: 'https://docs.expo.dev/workflow/android-studio-emulator/',
            title: 'Android Studio Emulator',
            description: 'Set up Android Studio and an emulator',
          },
          {
            link: 'https://docs.expo.dev/get-started/set-up-your-environment',
            title: 'Set up your environment',
            description: 'Pick your device and how you build, and get setup steps for just that',
          },
        ],
      },
      {
        heading: 'Add some delight',
        paragraphs: [
          "Your list works, so let's make it a bit more fun to use. [Skia](https://shopify.github.io/react-native-skia/) is the graphics engine behind Chrome and Android, and React Native Skia lets you draw with it in your app. Together with Reanimated for the animation, you can draw things that plain views can't do. Both are included in Expo Go, so there's nothing extra to set up.",
          {
            task: {
              id: 'add-a-filling-sphere',
              title: 'Optional: a sphere that fills up',
              intro: 'A sphere at the top of your list that fills with glowing liquid as you tick items off.',
              steps: [
                {
                  text: 'Ask your agent to add the sphere. The liquid is a shader: a small program that runs on the graphics card and works out the color of every pixel. Custom shaders are something plain views cannot do.',
                  prompt:
                    'Add a sphere at the top of the shopping list that fills with liquid as I tick items off. Draw the liquid with a custom shader: write it in SkSL, compile it with Skia.RuntimeEffect.Make from @shopify/react-native-skia, and drive its uniforms with react-native-reanimated. Install them with npx expo install. The uniforms are the time, the fill level, and two colors from my app. In the shader, the top of the liquid is a wave that moves slowly all the time, with a second, lighter wave behind it, and the liquid has a soft glow near the surface and a few small bubbles that rise. Clip it all to the circle. The fill level shows how many items are ticked off out of all items, from about 1% of the height when nothing is ticked off, so a thin layer of liquid always shows, up to 100% when everything is ticked off. When the last item gets ticked off, let the bubbles rise faster for a moment. When I tick an item off or untick it, the level rises or falls with a spring. Do not show a number on the sphere, since the list gets its own count later. Give the sphere an accessibility label instead, such as "2 of 5 ticked off", so a screen reader can still read it. When reduce motion is on, stop the time uniform and skip the spring. If the shader does not compile, log the error and show a plain circle instead. Check the Expo docs for both packages for my Expo SDK version first.',
                },
                {
                  text: 'Tick a few items off on your phone and watch the sphere fill up. Untick one and check that the level goes down. Then try changing the numbers in the shader, such as the wave speed or the colors, and watch the sphere change. When you like it, commit.',
                },
                {
                  text: 'Extra: make it slosh. Ask your agent to tilt the liquid with your phone. Try it on a real phone, since a simulator or an emulator has no real movement to read.',
                  prompt:
                    'Make the liquid in the sphere react to how I hold the phone. Read the tilt with DeviceMotion from expo-sensors, and install it with npx expo install. Pass the tilt to the code that draws the liquid: as a new uniform if it is a shader, or as a new input to the wave paths if it is drawn with paths. Keep the look the same. The surface of the liquid stays level with the ground, like real water, so it tilts on the screen when I tilt the phone. It sloshes a little and settles when I move the phone. Smooth the movement so it never jitters. Use a modest update rate, and stop listening when the screen is not shown. When reduce motion is on, or there is no motion data, such as on the web or in a simulator, keep the surface flat. Check the Expo docs for expo-sensors for my Expo SDK version first.',
                },
              ],
            },
          },
          {
            task: {
              id: 'add-confetti',
              title: 'Optional: confetti',
              intro: 'A burst of confetti when you tick off the last item on the list.',
              steps: [
                {
                  text: 'Ask your agent to add the confetti.',
                  prompt:
                    'Add a burst of confetti that plays when I tick off the last item on the shopping list, so every item is ticked off. Draw it with @shopify/react-native-skia and animate it with react-native-reanimated, and install them with npx expo install if they are not in the project yet. Play it once, only at the moment the last item gets ticked off: not when I open the app with every item already ticked off, and not again until an item is unticked or added. The confetti falls over the screen for a couple of seconds and must not block taps. Use the colors of my app. When reduce motion is on, skip the confetti. Check the Expo docs for both packages for my Expo SDK version first.',
                },
                {
                  text: 'Tick off every item on your phone and enjoy the confetti. Close and reopen the app, and check that it does not play again. Untick one item, tick it again, and check that it plays. Then commit.',
                },
              ],
            },
          },
          'Skia also works on the web, but it needs some extra setup to load CanvasKit there. Keep this in mind for when we bring the app to the web.',
          {
            link: 'https://docs.expo.dev/versions/latest/sdk/skia/',
            title: 'React Native Skia',
            description: 'Install and use Skia in your Expo app',
          },
        ],
      },
      {
        paragraphs: [
          {
            commit: 'be50ba1736ab2be872fb19dd67d3097344ef19f2',
            checkpoint: [
              'Your Expo app is a git repository, and `AGENTS.md` describes your app and your rules',
              'The `app-plan` skill is in your project',
              'Your plan and decisions are in `docs/plans/` and `docs/decisions/`',
              'Your shopping list runs on your phone in Expo Go, and keeps its items when you reopen the app',
              'Your work is committed in git',
            ],
          },
        ],
      },
    ],
  },
  {
    slug: 'give-your-agent-eyes',
    number: 4,
    title: 'Give your agent eyes',
    body: 'Let your agent see and tap your app, so it can check its own work',
    illustration: 'eyes',
    illustrationLabel:
      'A small robot looking at an app through a magnifying glass while it taps a button',
    content: [
      {
        paragraphs: [
          {
            summary: [
              'Your agent is coding blind',
              'Which version can you do?',
              'Let your agent check its own work',
              'Cloud simulators',
            ],
          },
        ],
      },
      {
        heading: 'Your agent is coding blind',
        paragraphs: [
          "So far, your agent has written UI code it can't see. It runs the type check and the tests, but it can't know for sure whether UI elements it creates are where they're supposed to be. You're the eyes, and that makes you the slowest part of the loop.",
          'agent-device fixes that. It\'s an open source tool from Callstack that lets your agent open your app, read what\'s on the screen, and tap, type, and scroll like a person. It reads the screen as a short list of everything on it ("a text field called Add an item, a button called Add"), and it can take screenshots too.',
          'It works on an iOS Simulator, an Android emulator, and a real phone. You only need one of them.',
          {
            link: 'https://docs.expo.dev/agents/agent-device/',
            title: 'agent-device',
            description: 'Let your agent use your app on a simulator or a device',
          },
        ],
      },
      {
        heading: 'Which version can you do?',
        paragraphs: [
          "Everyone can do some version of this lesson. Find your setup, and that's your version:",
          [
            'A Mac with Xcode: use the iOS Simulator. Press `i` where `npx expo start` is running, and Expo CLI installs Expo Go on the simulator for you.',
            'Any computer with Android Studio: use an Android emulator. Create one in Android Studio, then press `a`.',
            'Any computer and an Android phone: use your phone. Install the Android platform tools (`adb`), turn on USB debugging on your phone, and plug it in. Expo Go is already on it. The [agent-device install guide](https://agent-device.dev/docs/installation) has the details for real devices.',
            'Windows or Linux, and only an iPhone: you have two options.',
            [
              'Install Android Studio and use an Android emulator. Then you get the full version of this lesson.',
              'Or keep being the eyes: your agent makes the change, tells you exactly what to check, and you send it a screenshot from your phone.',
            ],
          ],
          "A real iPhone works too, but it needs a Mac with Xcode, Developer Mode, and a signed helper app with your Apple team ID. Free Apple accounts can run into signing errors. That's a lot for one lesson, so we'll skip it here.",
          {
            link: 'https://docs.expo.dev/get-started/set-up-your-environment',
            title: 'Set up your environment',
            description: 'Set up a simulator or an emulator, if you want one',
          },
        ],
      },
      {
        heading: 'Let your agent check its own work',
        paragraphs: [
          {
            task: {
              id: 'give-your-agent-eyes',
              title: 'Let your agent check its own work',
              intro:
                'Install agent-device, let your agent look at your app, then have it make a change and prove that it works.',
              steps: [
                {
                  text: 'Install agent-device. It needs the Node.js you installed in "Your AI setup". If you are keeping your phone as the eyes, skip to step 4.',
                  command: 'npm install -g agent-device@latest',
                },
                {
                  text: 'Check what agent-device can see. It lists your simulators, emulators, and phones, and warns about anything missing. Warnings for platforms you do not use, such as TV or HarmonyOS, are fine.',
                  command: 'agent-device doctor',
                },
                {
                  text: 'Install the agent-device skill, so your agent knows how to use it. It asks which agents to add it for: pick yours.',
                  command: 'npx skills add callstack/agent-device',
                },
                {
                  text: 'Start your app yourself: run `npx expo start`, then press `i` for the iOS Simulator or `a` for Android, or scan the QR code with your phone.',
                  command: 'npx expo start',
                },
                {
                  text: 'Pick your setup, and let your agent have a look. For "My screenshots": if your agent cannot take a pasted image, save the screenshot in your project folder and give it the file name.',
                  prompts: [
                    {
                      label: 'iOS Simulator',
                      prompt:
                        'Use agent-device to look at my app. It is running in Expo Go on the iOS Simulator, and I started the dev server myself, so do not start or restart it. Take a snapshot and a screenshot, and tell me what is on the screen.',
                    },
                    {
                      label: 'Android emulator',
                      prompt:
                        'Use agent-device to look at my app. It is running in Expo Go on an Android emulator, and I started the dev server myself, so do not start or restart it. Take a snapshot and a screenshot, and tell me what is on the screen.',
                    },
                    {
                      label: 'Android phone',
                      prompt:
                        'Use agent-device to look at my app. It is running in Expo Go on my Android phone, connected with USB debugging, and I started the dev server myself, so do not start or restart it. Take a snapshot and a screenshot, and tell me what is on the screen.',
                    },
                    {
                      label: 'My screenshots',
                      prompt:
                        'I will be your eyes for this app: I will send you screenshots from my phone. Here is one of my app right now. Tell me what is on the screen, and anything that looks off. If you cannot see images, tell me, and I will describe the screen instead.',
                    },
                  ],
                },
                {
                  text: 'Now ask for a small change that your agent can prove. Use the same setup as before.',
                  prompts: [
                    {
                      label: 'iOS Simulator',
                      prompt:
                        'Add two things to my shopping list: when the list is empty, show "Nothing on the list yet", and show the number of open items next to the title. Then prove it works with agent-device on the iOS Simulator, without touching my real items: add "Test milk" and "Test eggs" and check that the count goes up by 2, tick one off and check that it goes down by 1, then remove both. If my list was empty to start with, also check the empty state at the end. Save a screenshot of each state in docs/evidence/, and show them to me. Do not start or restart the dev server.',
                    },
                    {
                      label: 'Android emulator',
                      prompt:
                        'Add two things to my shopping list: when the list is empty, show "Nothing on the list yet", and show the number of open items next to the title. Then prove it works with agent-device on the Android emulator, without touching my real items: add "Test milk" and "Test eggs" and check that the count goes up by 2, tick one off and check that it goes down by 1, then remove both. If my list was empty to start with, also check the empty state at the end. Save a screenshot of each state in docs/evidence/, and show them to me. Do not start or restart the dev server.',
                    },
                    {
                      label: 'Android phone',
                      prompt:
                        'Add two things to my shopping list: when the list is empty, show "Nothing on the list yet", and show the number of open items next to the title. Then prove it works with agent-device on my Android phone, without touching my real items: add "Test milk" and "Test eggs" and check that the count goes up by 2, tick one off and check that it goes down by 1, then remove both. If my list was empty to start with, also check the empty state at the end. Save a screenshot of each state in docs/evidence/, and show them to me. Do not start or restart the dev server.',
                    },
                    {
                      label: 'My screenshots',
                      prompt:
                        'Add two things to my shopping list: when the list is empty, show "Nothing on the list yet", and show the number of open items next to the title. Then tell me exactly how to check it on my phone, without touching my real items: what test items to add, tick, and remove, and what I should see. I will send you a screenshot of each state, and you tell me if it is right.',
                    },
                  ],
                },
                {
                  text: 'Tell your agent how to check its work from now on. In "Green pastures" we told it to ask before it starts a simulator. Now it can check UI changes on its own.',
                  prompts: [
                    {
                      label: 'iOS Simulator',
                      prompt:
                        'Update AGENTS.md: after a UI change, check it with agent-device on the iOS Simulator, in Expo Go. You can do this without asking. Keep the rule that I start the dev server myself.',
                    },
                    {
                      label: 'Android emulator',
                      prompt:
                        'Update AGENTS.md: after a UI change, check it with agent-device on the Android emulator, in Expo Go. You can do this without asking. Keep the rule that I start the dev server myself.',
                    },
                    {
                      label: 'Android phone',
                      prompt:
                        'Update AGENTS.md: after a UI change, check it with agent-device on my Android phone, in Expo Go. You can do this without asking. Keep the rule that I start the dev server myself.',
                    },
                    {
                      label: 'My screenshots',
                      prompt:
                        'Update AGENTS.md: after a UI change, tell me exactly what to check on my phone, and ask me for a screenshot. Keep the rule that I start the dev server myself.',
                    },
                  ],
                },
              ],
            },
          },
          'One thing to know: when your agent closes its agent-device session, it can close Expo Go too. If your app disappears, open it again from the terminal where `npx expo start` is running.',
        ],
      },
      {
        heading: 'Cloud simulators',
        paragraphs: [
          "There's one more option, and we'll come back to it later: a device in the cloud. Your agent can check your app from any computer, even one that can't run a simulator. None of these are free for long, so treat them as something to know about, not something you need today.",
          'agent-device can connect to several device clouds. Some have a free trial or a small free allowance (checked on 30 November 2026, and prices change):',
          [
            'Limrun: a free trial of 2,000 minutes, one time.',
            'TestMu AI (formerly LambdaTest): 100 minutes of automated testing, with no credit card.',
            'BrowserStack: a free trial with 100 minutes of App Automate.',
            'AWS Device Farm: a one-time free trial of device minutes, then paid by the minute.',
          ],
          "Expo Simulators run an iOS or Android simulator on Expo's servers. They are on the paid Expo plans, not the Free plan.",
          {
            link: 'https://agent-device.dev/docs/device-clouds',
            title: 'Device clouds',
            description: 'How agent-device connects to each cloud provider',
          },
          'Cloud simulators come back as a bonus in "Automate with GitHub", where agentic workflows test your app for you. For today, a simulator, an emulator, or your own phone is plenty.',
        ],
      },
      {
        paragraphs: [
          {
            commit: 'd95d3a1d372e58a4818728217ec791678c7c34b0',
            checkpoint: [
              'You know which setup you have, and which version of this lesson it gives you',
              'Your agent described your app by looking at it',
              'Your agent made a UI change and proved that it works',
              '`AGENTS.md` says how your agent checks UI changes',
            ],
          },
        ],
      },
    ],
  },
  {
    slug: 'an-api-for-your-expo-app',
    number: 5,
    title: 'An API for your Expo app',
    body: 'Keep your API keys on a server',
    illustration: 'api',
    illustrationLabel:
      'A phone talking to a server that holds the key, and the server talking to the AI model',
    content: [
      {
        paragraphs: [
          {
            summary: [
              'Why your app needs an API',
              'Your first API route',
              'Build the Idea jar',
              'Optional: research an AI provider with your agent',
              'Optional: get a free AI key',
              'Optional: let AI write the ideas',
              'Who can call your route?',
            ],
          },
        ],
      },
      {
        heading: 'Why your app needs an API',
        paragraphs: [
          'Let\'s add an Idea jar to your home app! It has three buttons: "Dinner ideas", "Things to do with the kids", and "Seasonal home care tips". Press one and you get an idea. Not feeling it? Press "Give me another one".',
          "The ideas come from a list on your server. That's on purpose: you can change the list any time, without a new version of your app. And if you want to, you can later let an AI model write the ideas instead. That needs an API key.",
          "Here's the catch with keys: anything you put in your app, someone can get out of it. An app is just a file on a phone, and people can unpack it and read every string inside, including your key. Then they get to use your AI credits for free.",
          'So the key goes on a server instead. Expo Router has API routes: server code that lives in the same project as your app. Expo Hosting runs them for you. The key stays on the server, and the app only ever talks to your API.',
          'AI is optional in this lesson. Everyone builds the Idea jar with the list. If you want AI, do the three optional sections after it. If not, skip them, and everything else in the course works the same.',
        ],
      },
      {
        heading: 'Your first API route',
        paragraphs: [
          "Before we add any AI, let's start small: an API route that just says hello. It's the quickest way to see how API routes work, and to check that deploying works before there's anything else to go wrong.",
          {
            task: {
              id: 'hello-world-api-route',
              title: 'Create a hello world API route',
              intro: 'Add an API route, try it on your computer, then deploy it to Expo Hosting.',
              steps: [
                {
                  text: 'Ask your agent to add the API route.',
                  prompt:
                    'Add an Expo Router API route at /api/hello that returns { "message": "Hello world" } as JSON. Set up the app config so API routes work, and tell me if I need to restart the dev server.',
                },
                {
                  text: 'Start the development server again if your agent says so.',
                  command: 'npx expo start',
                },
                {
                  text: 'Open `/api/hello` in your browser, on the address your dev server prints, such as [http://localhost:8081/api/hello](http://localhost:8081/api/hello). You should see your message!',
                },
                {
                  text: "Deploying needs an Expo account. If you don't have one yet, sign up. Expo Hosting is included on the free plan.",
                  link: {
                    href: 'https://expo.dev/signup',
                    title: 'Sign up to Expo',
                    description: 'Create your free Expo account',
                  },
                },
                {
                  text: 'Install EAS CLI, the command line tool for Expo services, if you have not already.',
                  command: 'npm install --global eas-cli',
                },
                {
                  text: 'Log in to your Expo account.',
                  command: 'eas login',
                },
                {
                  text: 'Now deploy only the API to Expo Hosting. Your app does not run on the web yet, so export the API routes without the web pages. We bring the app to the web later, in "Bring your app to the web".',
                  command: 'npx expo export --platform web --api-only',
                },
                {
                  text: 'Then deploy the export. The first time, it asks you a few questions, such as a name for your URL: `my-home-app` gives you `my-home-app.expo.app`. `--prod` puts the deploy at that address. Without it, every deploy gets its own preview URL instead.',
                  command: 'eas deploy --prod --environment production',
                },
                {
                  text: 'Open `/api/hello` on your new `expo.app` address. Your API is live on the internet!',
                },
                {
                  text: "Ask your agent to write down how deploying works in your agents guide. Then it knows what to do next time, and it won't deploy the web side of your app before it's ready.",
                  prompt:
                    'Add a Deploying section to AGENTS.md. Explain that deploying means exporting only the API routes and uploading them to Expo Hosting, where they run at my production URL on expo.app (put the real URL in). List the two commands: npx expo export --platform web --api-only, then eas deploy --prod --environment production, which gives the API routes the environment variables from the production environment on EAS. Say that we never deploy the web side of the app for now, only the API routes.',
                },
              ],
            },
          },
          {
            link: 'https://docs.expo.dev/router/web/api-routes/',
            title: 'API routes',
            description: 'How API routes work in Expo Router',
          },
        ],
      },
      {
        heading: 'Build the Idea jar',
        paragraphs: [
          'Now hand it over to your agent. It has the Expo skills from earlier, so it knows how API routes and Expo Hosting work.',
          {
            task: {
              id: 'build-magic-add',
              title: 'Build the Idea jar',
              intro: 'Plan the feature, build the API route, and deploy it to Expo Hosting.',
              steps: [
                {
                  text: 'Ask your agent to plan the feature. Read the plan before you say yes.',
                  prompt:
                    'Make a plan for an Idea jar screen in my home app. It has three buttons: "Dinner ideas", "Things to do with the kids", and "Seasonal home care tips". There is no text box. When I press a button, the app shows one short idea for that topic, with a "Give me another one" button that gets a different idea for the same topic, never the same one twice in a row. Seasonal tips should fit the current month on the phone. Add an Expo Router API route at /api/ideas that takes the topic and returns one random idea from a list on the server, as JSON. Do not use an AI model. Write about 20 dinner ideas, about 20 things to do with the kids, and 4 seasonal home care tips for each month, each one short sentence. Only accept the three topics. Show an error in the app if the request fails. The app on my phone must reach the route in development and from my expo.app URL. Then deploy the API routes to Expo Hosting as AGENTS.md describes, with --environment production.',
                },
                {
                  text: 'Let your agent build it and deploy it again, to the same `expo.app` address as your hello world route.',
                },
                {
                  text: 'On your phone, open the Idea jar and press "Seasonal home care tips". Then press "Give me another one" a few times. A new idea every time!',
                },
              ],
            },
          },
          {
            link: 'https://docs.expo.dev/eas/hosting/api-routes/',
            title: 'API routes on Expo Hosting',
            description: 'Logs, requests, and how API routes run',
          },
        ],
      },
      {
        heading: 'Optional: research an AI provider with your agent',
        paragraphs: [
          'Want the Idea jar to ask an AI model instead of the list? This section and the next two show you how. Skip them, and your Idea jar keeps using the list.',
          "There are a lot of AI providers out there, and their free plans change all the time. So instead of me just telling you which one to pick, let's have your agent do the research first.",
          {
            task: {
              id: 'research-an-ai-provider',
              title: 'Optional: research an AI provider',
              intro: 'Ask your agent to compare free AI APIs, and see what it recommends.',
              steps: [
                {
                  text: 'Ask your agent to research the options. Let it search the web, so it reads the current plans and not what it remembers.',
                  prompt:
                    "I want to call an AI model from an Expo Router API route deployed to Expo Hosting, which runs on Cloudflare Workers. Research which AI provider to use. It must have a free API key with no credit card, and enough free requests a day for one person building an app. It should accept OpenAI-style chat completion requests, so I can change providers later. Check each provider's terms for anything that stops me from using the free plan in an app with real users. Compare at least three options in a table, with links to your sources, and recommend one. If you cannot search the web, tell me, and I will paste the pricing pages for you.",
                },
                {
                  text: 'Read the table. Does every claim have a source? Is anything out of date?',
                },
              ],
            },
          },
          "When I asked, in November 2026, I ended up with Groq. The free plan doesn't need a credit card, it gives you 1,000 requests a day on its open models, and it's really fast, so your app feels snappy. Gemini has a free plan too, but its terms say you have to use the paid plan once your app has users in the UK, the EU, or Switzerland. Good to know before you ship!",
          "If your agent picked something else, that's fine too. We'll write the API route so you can switch providers by changing three environment variables, without touching the code.",
          {
            link: 'https://console.groq.com/docs/rate-limits',
            title: "Groq's free plan",
            description: 'Requests and tokens per minute and per day, for each model',
          },
        ],
      },
      {
        heading: 'Optional: get a free AI key',
        paragraphs: [
          {
            task: {
              id: 'get-an-ai-key',
              title: 'Optional: get your key and save it on EAS',
              intro:
                'Create a Groq API key, and save it with the provider details as EAS environment variables.',
              steps: [
                {
                  text: "Sign up to Groq, then create an API key. Copy it somewhere safe for a minute: Groq only shows it once. Your key is a password, so don't commit it or share it.",
                  link: {
                    href: 'https://console.groq.com/keys',
                    title: 'Groq API keys',
                    description: 'Sign up and create a key',
                  },
                },
                {
                  text: 'Save the key as an EAS environment variable called `LLM_API_KEY`, for the production and development environments. The command asks for the value: paste your key. This keeps it out of your code and out of git.',
                  command:
                    'eas env:set --name LLM_API_KEY --visibility sensitive --environment production --environment development',
                },
                {
                  text: "Save which provider and model to use. These aren't secret, so they can be plain text.",
                  commands: [
                    {
                      label: 'Provider address',
                      command:
                        'eas env:set --name LLM_BASE_URL --value https://api.groq.com/openai/v1 --visibility plaintext --environment production --environment development',
                    },
                    {
                      label: 'Model',
                      command:
                        'eas env:set --name LLM_MODEL --value openai/gpt-oss-20b --visibility plaintext --environment production --environment development',
                    },
                  ],
                },
                {
                  text: 'Pull the development variables into a `.env.local` file, so your API routes can use them on your computer too. Check that `.env.local` is in your `.gitignore`! One rule for the whole course: secrets like this key go in the production and development environments only, never in preview, and never in the app itself.',
                  command: 'eas env:pull --environment development',
                },
              ],
            },
          },
          "No AI key on the day, or the sign up doesn't work? Keep the list. Everything else in the course works the same, and you can come back to this later. Bonus: if you'd rather use another provider, only the three variables change. For Gemini, the provider address is `https://generativelanguage.googleapis.com/v1beta/openai/`, with a key from Google AI Studio. For OpenRouter, it's `https://openrouter.ai/api/v1`. Pick a model from their docs.",
        ],
      },
      {
        heading: 'Optional: let AI write the ideas',
        paragraphs: [
          'Your key is saved, so now your route can ask the AI model. The list stays as a backup: when there is no key, the route uses the list, like before.',
          {
            task: {
              id: 'build-magic-add-ai',
              title: 'Optional: let AI write the ideas',
              intro: 'Change the Idea jar route to ask an AI model, and deploy it.',
              steps: [
                {
                  text: 'Ask your agent to change the route.',
                  prompt:
                    'Change my /api/ideas route so it asks an AI model for the idea, instead of picking one from the list. Keep accepting only the three topics, so nobody can use my route to send their own prompts, and keep the same JSON response. Seasonal tips should fit the current month. Call the model with fetch, as an OpenAI-style chat completion request to LLM_BASE_URL, with the LLM_MODEL model and the LLM_API_KEY key. All three are set in EAS environment variables, and in .env.local on my computer. Never send the key to the app. Keep each idea short, and set a low limit on the output tokens, with the parameter that the docs of my provider name for it. Check the model output before using it. If LLM_API_KEY is not set, use the list as before. Then deploy the API routes to Expo Hosting as AGENTS.md describes.',
                },
                {
                  text: 'Restart the dev server, so it reads the new variables in `.env.local`.',
                  command: 'npx expo start',
                },
                {
                  text: 'On your phone, open the Idea jar and press "Give me another one" a few times. These ideas are new, not from your list!',
                },
              ],
            },
          },
          {
            link: 'https://docs.expo.dev/eas/environment-variables/',
            title: 'EAS environment variables',
            description: 'Environments, visibility, and how to use them',
          },
        ],
      },
      {
        heading: 'Who can call your route?',
        paragraphs: [
          'Kept the list? There is no key and nothing to bill, so you can skip this part.',
          "Here's the thing: your route is open. Anyone who finds your `expo.app` address can call `/api/ideas`. So what stops a stranger from running up a huge bill? Quite a lot, actually:",
          [
            "Your key has no credit card behind it. On a free plan, the provider can't bill you. The worst that can happen is that your free requests run out for the day, and the Idea jar stops until tomorrow.",
            "Your route only accepts three topics, and there's no text box. Nobody can use it as a free chatbot with your key.",
            'Each idea is short, so each request only uses a few tokens.',
          ],
          "That's enough for now. When your app has a database, we'll add limits: a few ideas a day for each household, and a cap for the whole app.",
          'If you ever add a credit card to your AI account, check whether your provider lets you set a spending limit, and set one before your app has users.',
        ],
      },
      {
        paragraphs: [
          {
            commit: '125624bebace53c61009643dbd0fc188e0ed655b',
            checkpoint: [
              'Your hello world API route works on your computer and on `expo.app`',
              'Your API routes are deployed to Expo Hosting',
              'The Idea jar gives you ideas from the list on your phone',
              'If you added AI, you know why you picked your provider, and your API key is an EAS environment variable, not in git',
            ],
          },
        ],
      },
    ],
  },
  {
    slug: 'add-a-database',
    number: 6,
    title: 'Add a database',
    body: 'Keep your data on a server, and share it with your household',
    illustration: 'database',
    illustrationLabel:
      'One database above a house, connected to three phones that show the same list',
    content: [
      {
        paragraphs: [
          {
            summary: [
              'Why your list needs a shared database',
              'Add Convex to your app',
              'Households without sign in',
              'Build households and invites',
              'Put limits on your AI route',
            ],
          },
        ],
      },
      {
        heading: 'Why your list needs a shared database',
        paragraphs: [
          'A home app is better when the whole household is in it. But right now your shopping list lives on one phone. To share it, the list needs to live on a server, and everyone needs to see the same one.',
          "We'll use Convex for that. It's a database and backend in one, and Expo has an integration for it, so you set it up with one command. And it's reactive: when someone ticks off the milk, it's ticked off on everyone's phone straight away.",
          "Convex doesn't have permission rules on the database. Instead, every function checks in code what the caller is allowed to do. Your agent writes those checks, so we'll ask for them in the plan.",
        ],
      },
      {
        heading: 'Add Convex to your app',
        paragraphs: [
          {
            task: {
              id: 'add-convex',
              title: 'Connect Convex',
              intro: 'Create a Convex project from EAS CLI, with no separate sign up.',
              steps: [
                {
                  text: 'Run the Convex integration in your project folder. It creates a Convex project, installs `convex`, writes the Convex settings to `.env.local`, and saves the Convex URL as an EAS environment variable.',
                  command: 'eas integrations:convex:connect',
                },
                {
                  text: 'To open the Convex dashboard later, accept the team invite that Convex sends to your Expo email. Convex signs you in with Google or GitHub, so use an account with the same email.',
                },
              ],
            },
          },
          'Two things to know. First, your app now has one Convex database for testing and for your household, so keep test data in a test household. Second, `eas env:pull` replaces your whole `.env.local` file, including the lines Convex just added. So from now on, do not run it again. If you add a new EAS variable later, add it to `.env.local` yourself too.',
          {
            link: 'https://expo.dev/blog/convex-is-a-backend-for-expo-apps',
            title: 'Convex is now a one-command backend for Expo apps',
            description: 'What the integration sets up for you',
          },
        ],
      },
      {
        heading: 'Households without sign in',
        paragraphs: [
          "Most apps would add sign in here. But sign in is a lot of setup for a workshop, and a home app doesn't really need it. So we'll use the same trick as a shared link: whoever has the code is in.",
          'The first time you open the app, it makes a household in Convex and remembers it on your phone. To join, someone types your invite code. No passwords, and no accounts.',
          'The trade-off: anyone who has your code can see and change your list, so only share it with your household. A long, random household ID, and a limit on how often someone can try a code, stop strangers from guessing their way in.',
          'One more thing comes with keeping data on a server: people must be able to delete it. Apple asks every privacy policy to say how someone can ask for their data to be deleted, and Google Play asks about it in the data safety form. That\'s why the plan below adds a "Delete household data" button. We come back to it in "Marketing assets".',
        ],
      },
      {
        heading: 'Build households and invites',
        paragraphs: [
          {
            task: {
              id: 'build-households',
              title: 'Share your shopping list',
              intro: 'Plan households and invites, build them, and try them with someone else.',
              steps: [
                {
                  text: 'Ask your agent to plan the change. Read the plan before you say yes: check that every function checks the household.',
                  prompt:
                    'Make a plan to share my shopping list with my household, using Convex, without sign in. The first time the app opens, create a household in Convex with a long random ID that nobody can guess, and save that ID on the device with AsyncStorage. This replaces the storage from my first plan. A household has one shopping list and a short invite code. The app can show the invite code, and someone else can type it to join that household: then their device saves the same household ID. Limit how often a device can try invite codes with the Convex rate limiter component, and also limit all tries together, so nobody can guess a code. Keep the shopping list in Convex instead of on the phone, so everyone in the household sees the same list and changes show up straight away. Start the shared list empty: do not import the items from the phone, and tell me that in the plan. Every Convex function that reads or changes household data takes the household ID, and checks that the household exists before it does anything. Add a settings screen with the invite code and a "Delete household data" button, which deletes the household and its items in Convex, and forgets the household on this device. Other devices in a deleted household start a new, empty household. I run npx convex dev in my own terminal, and it pushes the Convex functions when they change. Add a line to AGENTS.md: never run eas env:pull, because it replaces .env.local and removes the Convex settings. Before you say you are done, check each part of this prompt and tell me which ones pass.',
                },
                {
                  text: 'Open a second terminal in your project folder, such as a new tab, and start Convex there. Leave it running, next to your dev server in the first terminal. It pushes your Convex functions every time your agent changes them.',
                  command: 'npx convex dev',
                },
                {
                  text: 'Let your agent build it.',
                },
                {
                  text: 'Find someone to share with: a friend at the workshop, or a second phone. They need your app, not theirs: they scan the QR code from your dev server in Expo Go (on the same Wi-Fi, or start your server with `--tunnel`), then type your invite code.',
                },
                {
                  text: 'Add an item on your phone. It shows up on theirs! Now they tick it off, and watch your phone.',
                },
              ],
            },
          },
        ],
      },
      {
        heading: 'Put limits on your AI route',
        paragraphs: [
          'Now that you have a database, let\'s close the gap from "An API for your Expo app". Your route will ask Convex before it calls the AI model, and Convex keeps count:',
          [
            'A limit for each household, such as 20 ideas a day.',
            'A limit for the whole app, such as 300 ideas a day. People can fake a household ID, so this is the one that really protects you.',
          ],
          "Pick the numbers from your provider's free plan: keep the whole app limit well under your free requests a day.",
          'Kept the list, with no AI? Your route costs nothing to call, so you can skip this task.',
          {
            task: {
              id: 'limit-ai-requests',
              title: 'Limit your Idea jar',
              intro: 'Add a limit for each household and one for the whole app, and try them.',
              steps: [
                {
                  text: 'Ask your agent to add the limits.',
                  prompt:
                    'Add limits to my /api/ideas route with the Convex rate limiter component (@convex-dev/rate-limiter). Before the route calls the AI model, it calls a Convex mutation that checks two limits: 20 ideas a day for each household, and 300 ideas a day for the whole app. Every request that reaches the check counts toward the whole app limit, even one with a household ID that does not exist. The app sends its household ID with each request. If a limit is hit, the route returns 429 without calling the model, and the app shows a friendly message, such as "That\'s all the ideas for today. Try again tomorrow!" The route reaches Convex with the Convex URL from the environment variables. The mutation is public, so the route also sends a shared secret, IDEAS_RATE_LIMIT_SECRET, and the mutation refuses a call with a wrong secret. Make a random secret, and save it in three places: as one new line in .env.local (do not run eas env:pull), on my Convex dev deployment with npx convex env set, and on EAS in the production environment only, with sensitive visibility. Tell me to restart npx expo start, because the dev server reads .env.local only when it starts. Then deploy as AGENTS.md describes.',
                },
                {
                  text: 'Ask your agent to set the household limit to 2 for a minute. Get ideas in the Idea jar until you see the message: it comes on the third idea. Then ask it to put the limit back.',
                },
              ],
            },
          },
          {
            link: 'https://www.convex.dev/components/rate-limiter',
            title: 'Rate Limiter',
            description: 'The Convex component that counts the requests',
          },
        ],
      },
      {
        paragraphs: [
          {
            commit: 'a0e1bec086265e3ac5be50e839aefc4c6528da12',
            checkpoint: [
              'Your app has a Convex project, made with the EAS integration',
              'You can invite someone to your household with a code, with no sign in',
              'Your shopping list is shared, and changes show up on every phone',
              'You can delete your household data from the app',
              'If you use AI, your Idea jar has a limit for each household and one for the whole app',
            ],
          },
        ],
      },
    ],
  },
  {
    slug: 'bring-your-app-to-the-web',
    number: 7,
    title: 'Bring your app to the web',
    body: 'Run the same app in a browser, at your expo.app address',
    illustration: 'platforms',
    illustrationLabel:
      'One block of code that branches out to an iPhone, an Android phone, and a browser window',
    content: [
      {
        paragraphs: [
          {
            summary: [
              'One codebase, three platforms',
              'Run your app on the web',
              'Let your agent see the browser',
              'Deploy your web app',
            ],
          },
        ],
      },
      {
        heading: 'One codebase, three platforms',
        paragraphs: [
          "Your household has the app on their phones. But sometimes you're at your laptop, and you just want to add something to the list. Good news: your app can already run in a browser!",
          'Expo Router apps run on iOS, Android, and the web from the same code. Your project came with React Native Web, which turns your React Native views into HTML. So most of your app just works. Some things will not, and that is what this section is for.',
          'We waited until now on purpose. If your shopping list used SQLite on the phone, the web would need extra setup for it. Now the list lives in Convex, which works the same everywhere.',
          'Not everything exists on every platform. Haptics, for example, are only on phones. When a feature only works on some platforms, your agent has two tools:',
          [
            "`Platform.OS`, for a small difference in your code, such as `if (Platform.OS !== 'web')`.",
            'A `.web.tsx` file next to the normal one, for a bigger difference. The web uses `button.web.tsx`, and iOS and Android use `button.tsx`. A route in `src/app` always needs the normal file too.',
          ],
          {
            link: 'https://docs.expo.dev/router/advanced/platform-specific-modules/',
            title: 'Platform-specific modules',
            description: 'Platform.OS and platform file extensions in Expo Router',
          },
        ],
      },
      {
        heading: 'Run your app on the web',
        paragraphs: [
          {
            task: {
              id: 'run-on-the-web',
              title: 'Get your app working in a browser',
              intro: 'Open your app on the web, see what breaks, and ask your agent to fix it.',
              steps: [
                {
                  text: 'Start the development server, and press `w`. Your app opens in your browser, on the address the dev server prints, such as [http://localhost:8081](http://localhost:8081).',
                  command: 'npx expo start',
                },
                {
                  text: 'Click around. Add an item, open the Idea jar, and open your settings. Write down what breaks or looks wrong.',
                },
                {
                  text: 'Ask your agent to fix it. Put what you saw at the end of the prompt.',
                  prompt:
                    'Make my app work on the web, as well as on iOS and Android. Run npx expo export --platform web to find build errors, and fix them. Remove expo-sqlite if nothing uses it any more, since the shopping list lives in Convex now. Check that the browser remembers its household after a reload, the same way the phone does. Alert.alert with buttons does nothing on the web, so confirm actions such as deleting inside the screen there. If the app uses @shopify/react-native-skia, follow its web installation guide for Expo to load CanvasKit. If a feature does not exist on the web, use Platform.OS for a small difference, or a .web.tsx file for a bigger one, and tell me which features are different on the web. Do not change how the app works on iOS and Android.',
                },
                {
                  text: "Check the app in your browser again, and on your phone. Both should work! If your agent added a `.web.tsx` file and you don't see the change, restart the dev server.",
                },
              ],
            },
          },
          {
            link: 'https://docs.expo.dev/workflow/web/',
            title: 'Develop websites with Expo',
            description: 'How Expo apps run on the web',
          },
        ],
      },
      {
        heading: 'Let your agent see the browser',
        paragraphs: [
          'In "Give your agent eyes", your agent learned to look at your app on a phone. agent-device can drive a browser too, so your agent can check the web version itself. Web needs Node.js 24 or newer.',
          {
            task: {
              id: 'agent-device-web',
              title: 'Give your agent a browser',
              intro: 'Set up the agent-device browser, and let your agent check the web version.',
              steps: [
                {
                  text: 'Check your Node.js version. It must be 24 or newer.',
                  command: 'node --version',
                },
                {
                  text: 'Set up the browser for agent-device. You only do this once.',
                  command: 'agent-device web setup',
                },
                {
                  text: 'Check that the browser setup works.',
                  command: 'agent-device web doctor',
                },
                {
                  text: 'With your dev server running, ask your agent to look.',
                  prompt:
                    'Use agent-device with --platform web to open my app in the browser, at the address my dev server prints (usually http://localhost:8081). Take a screenshot of each screen in a wide window, then set the viewport to the size of a phone and take them again. Tell me what looks wrong, and do not change any code yet.',
                },
                {
                  text: 'Ask your agent to remember to check the web.',
                  prompt:
                    'Add a line to AGENTS.md: the app runs on iOS, Android, and the web. After a change, also check the web version, with agent-device --platform web, at the address my dev server prints (usually http://localhost:8081).',
                },
              ],
            },
          },
          'No Node.js 24? Check the browser yourself, and send your agent a screenshot, like in "Give your agent eyes".',
          'Your app probably looks stretched in a wide window. That is fine for now: we give it a layout for wide screens in "Design".',
        ],
      },
      {
        heading: 'Deploy your web app',
        paragraphs: [
          'Until now, you deployed only your API routes, with `--api-only`. Now that your app works on the web, deploy all of it. Your API routes stay at the same addresses, and your `expo.app` address shows your app.',
          'Your live app also deserves its own database, so your household never sees your test data. So before we deploy, we give Convex a production deployment, and give EAS the production values.',
          'One catch: `npx expo export` puts the `EXPO_PUBLIC_` values from your `.env.local` into the web app, such as `EXPO_PUBLIC_CONVEX_URL`. So before you export, you pull the production values into `.env.local`, and after you deploy, you pull the development values back. Remember how `eas env:pull` used to wipe your Convex settings? The first step saves them on EAS, so pulling is safe from now on.',
          {
            task: {
              id: 'deploy-the-web',
              title: 'Deploy the whole app',
              intro:
                'Set up Convex for production, update your deploy steps, deploy, and share the link with your household.',
              steps: [
                {
                  text: 'Ask your agent to save everything in `.env.local` on EAS, so `eas env:pull` does not wipe it.',
                  prompt:
                    'Compare my .env.local with the variables in the development environment on EAS (eas env:list --environment development). Save each variable that is missing on EAS to the development environment with eas env:set, with the same value. Use plaintext visibility for EXPO_PUBLIC_ variables and CONVEX_DEPLOYMENT, and sensitive for the rest. Never use secret visibility, because eas env:pull cannot read a secret. Do not change any values. Then show me the list from eas env:list --environment development.',
                },
                {
                  text: 'Create a production deployment in Convex. Open your project connections, and pick your account and project. Click the Convex deployment at the top of the page, then "Create a production deployment". Copy its cloud URL, which ends in `.convex.cloud`.',
                  link: {
                    href: 'https://expo.dev/accounts/[accountName]/projects/[appName]/settings/connections',
                    title: 'Project connections',
                    description: 'Your Convex deployments on expo.dev',
                  },
                },
                {
                  text: 'Save the cloud URL on EAS as `EXPO_PUBLIC_CONVEX_URL`. The Convex integration saved one `EXPO_PUBLIC_CONVEX_URL` for every environment, so this takes two commands. The first moves it to production and preview, with the new URL: your preview builds are for your household, so they use the production database too. The second gives development its own, with the dev URL from your `.env.local`.',
                  commands: [
                    {
                      label: 'Production',
                      command:
                        'eas env:create --name EXPO_PUBLIC_CONVEX_URL --value https://your-production-deployment.convex.cloud --visibility plaintext --environment production --environment preview --force',
                    },
                    {
                      label: 'Development',
                      command:
                        'eas env:create --name EXPO_PUBLIC_CONVEX_URL --value https://your-dev-deployment.convex.cloud --visibility plaintext --environment development',
                    },
                  ],
                },
                {
                  text: 'If you added AI and limits to the Idea jar: make a new random secret for your limits, and save it in two places: on EAS for your API route, and on your Convex production deployment. Both commands ask for the value: paste the same secret.',
                  commands: [
                    { label: 'Make a secret', command: 'openssl rand -base64 32' },
                    {
                      label: 'EAS',
                      command:
                        'eas env:set --name IDEAS_RATE_LIMIT_SECRET --visibility sensitive --environment production',
                    },
                    { label: 'Convex', command: 'npx convex env set --prod IDEAS_RATE_LIMIT_SECRET' },
                  ],
                },
                {
                  text: 'In the Convex dashboard, open your production deployment, go to Settings, and generate a production deploy key. Save it on EAS as `CONVEX_DEPLOY_KEY`. The command asks for the value: paste the key.',
                  command:
                    'eas env:set --name CONVEX_DEPLOY_KEY --visibility sensitive --environment production',
                },
                {
                  text: 'Ask your agent to update how you deploy.',
                  prompt:
                    'Update the Deploying section in AGENTS.md. Deploying now means pushing the Convex functions to the production deployment, then exporting the whole web app, the screens and the API routes, and uploading it to Expo Hosting. Run these commands in this order: eas env:pull --environment production, npx convex deploy, npx expo export --platform web, eas deploy --prod --environment production, then eas env:pull --environment development. Explain why: npx convex deploy reads CONVEX_DEPLOY_KEY from .env.local, and npx expo export puts the EXPO_PUBLIC_ values from .env.local into the web app, so both need the production values. Always pull the development values back at the end. Remove --api-only everywhere. Replace the rule that says never run eas env:pull: every value in .env.local is on EAS now, so a new variable goes on EAS first, and then you pull.',
                },
                {
                  text: 'Deploy. Run the commands in this order.',
                  commands: [
                    { label: 'Pull production', command: 'eas env:pull --environment production' },
                    { label: 'Convex', command: 'npx convex deploy' },
                    { label: 'Export', command: 'npx expo export --platform web' },
                    { label: 'Deploy', command: 'eas deploy --prod --environment production' },
                    { label: 'Pull development', command: 'eas env:pull --environment development' },
                  ],
                },
                {
                  text: "Open your `expo.app` address. There is your app! It starts with an empty household, because production has its own database. Try the Idea jar: your API routes still work. Don't forget that last pull: without it, your dev server talks to your production database.",
                },
                {
                  text: 'Try it with two browser windows, side by side. Your phone still uses your development database, so stay on the web. Open the second one as a new incognito window, so it starts as a new device. Copy the invite code from the first window, type it in the second, and see the same shopping list. Tick something off in one window, and watch the other!',
                },
              ],
            },
          },
          {
            link: 'https://docs.expo.dev/eas/hosting/get-started/',
            title: 'Get started with Expo Hosting',
            description: 'Export and deploy your web app',
          },
        ],
      },
      {
        paragraphs: [
          {
            commit: '236bb25faf120e64f655a9484c87b6937a43c233',
            checkpoint: [
              'Your app runs in the browser, and still works on your phone',
              'Your agent can check the web version with agent-device, or you send it screenshots',
              'Your whole app is live at your `expo.app` address, with your API routes',
              'Your household can use the shopping list from a laptop',
            ],
          },
        ],
      },
    ],
  },
  {
    slug: 'design',
    number: 8,
    title: 'Design',
    body: 'Give your app a look of its own',
    illustration: 'design',
    illustrationLabel:
      'A brush adding the last touches to an app icon, next to a finished splash screen',
    content: [
      {
        paragraphs: [
          {
            summary: [
              'Write a design brief with your agent',
              'Pick a direction',
              'Design and build every screen',
              'Design your app icon',
              'A favicon and a share image',
            ],
          },
        ],
      },
      {
        heading: 'Write a design brief with your agent',
        paragraphs: [
          "Your app works, but it probably looks like every other app an agent has built. Time to fix that! Even if you're not a designer, a good prompt for an AI designer can point in a solid direction, and your agent is excellent at writing prompts.",
          'Your agent knows your app better than anyone: every screen, every feature, and how they fit together. So ask it to look through everything you have built, and turn that into a design brief.',
          'Before you ask, think about how you want your app to look and feel:',
          [
            'Modern and minimal, or warm and cozy?',
            'Native: like an iOS app on iPhone, and like an Android app on Android? Or the same custom look on both?',
            'A bit fun, or even a bit wild? Or calm and simple?',
            'Light mode, dark mode, or both?',
            'How should it look in a wide browser window? Just the phone layout in the middle, or a layout that uses the space?',
            'Any colors, fonts, or apps you love?',
          ],
          {
            task: {
              id: 'write-a-design-brief',
              title: 'Write your design brief',
              intro: 'Ask your agent to review your app and write a brief for an AI designer.',
              steps: [
                {
                  text: 'Ask your agent to write the brief. Change the last sentence to the look you want.',
                  prompt:
                    "Review all the features we have in the app and create a design brief to hand off to an AI designer. Have them create 4 POC designs for me to pick a direction before building all the screens. I'm looking for a clean peaceful design.",
                },
                {
                  text: 'Read the brief. Is every screen there? Does it sound like the app you want?',
                },
              ],
            },
          },
        ],
      },
      {
        heading: 'Pick a direction',
        paragraphs: [
          {
            task: {
              id: 'pick-a-direction',
              title: 'Get four directions and pick one',
              intro:
                'Send the brief to an AI designer, compare the directions, and iterate on the one you like.',
              steps: [
                {
                  text: 'Paste the brief into an AI design tool. As of November 2026, [Claude Design](https://claude.ai/design) is on every Claude plan, including Free, and [Google Stitch](https://stitch.withgoogle.com) is free with a Google account. No design tool? See below.',
                },
                {
                  text: 'Compare the four directions. Which one feels like your home? Pick one. You can take bits you like from the others too.',
                },
                {
                  text: 'Iterate on it until you love it. Look at other apps for inspiration: [Mobbin](https://mobbin.com) collects screens from real apps, and [Dribbble](https://dribbble.com) shows work from designers. Take what you like back to the design tool.',
                },
              ],
            },
          },
          { subheading: 'No design tool? Let your agent design' },
          'You don\'t need a design tool for this. Your coding agent can build the four directions right in your app, and you compare them on your phone, which is where your app will live anyway. The Expo skills you installed in "Your AI setup" help it make screens that feel native, and with agent-device it can look at its own work.',
          {
            prompt:
              'Read the brief. Build the four design directions it asks for in the app, on the same two or three key screens, without changing any features. Add a temporary switch in the app so I can flip between the directions on my phone. Use agent-device to take a screenshot of each direction, look at them, and fix anything that looks off before you show me. If you cannot use agent-device, tell me what to check on my phone instead. When I pick a direction, remove the switch and the other three.',
          },
          'Then iterate the same way: tell your agent what you like and what you do not, and check again on your phone. When it is time to design every screen, skip the export step below, and ask your agent to use the direction you picked on every screen.',
        ],
      },
      {
        heading: 'Design and build every screen',
        paragraphs: [
          'Only once you are happy with the direction, ask the designer for the rest of the screens. Changing the look of three screens is quick, but changing it on every screen is not!',
          {
            task: {
              id: 'design-and-build',
              title: 'Design and build every screen',
              intro: 'Design the rest of the screens, export them, and have your agent build them.',
              steps: [
                {
                  text: 'Ask the designer to design every screen in the brief, in the direction you picked.',
                },
                {
                  text: 'Export the design. For example, ask the design tool to make a zip file with the designs and handover notes. Put the zip file in your project in `docs/design/`.',
                },
                {
                  text: 'Ask your agent to build the design. Attach the zip file to the prompt, or add its path, such as `docs/design/design.zip`.',
                  prompt: 'Implement this design.',
                },
                {
                  text: 'Check the app on your phone, in light and dark mode if you designed both.',
                },
              ],
            },
          },
        ],
      },
      {
        heading: 'Design your app icon',
        paragraphs: [
          "Now that your app has a look, it needs an icon to match. It's the first thing people see on their home screen and in the store, so it's worth getting a few options.",
          'An app icon is not quite the same on iOS and Android:',
          [
            'iOS: one 1024 by 1024 pixel image, plus a dark and a tinted version for people who use those home screen styles. Or use Icon Composer, which comes with Xcode: it makes one icon file that covers every style.',
            'Android: an adaptive icon, with a foreground layer and a background layer. Android cuts the icon into a circle or another shape, so only the middle of it shows: keep your logo inside the middle 66 of the 108 units, and leave the rest as background.',
            'Android also has themed icons, which take their color from the wallpaper. For that, it needs a monochrome image: your logo in one color, on a transparent background.',
          ],
          {
            link: 'https://docs.expo.dev/develop/user-interface/splash-screen-and-app-icon/',
            title: 'Splash screen and app icon',
            description: 'What Expo needs for the icon on iOS and Android',
          },
          {
            task: {
              id: 'design-an-app-icon',
              title: 'Design your app icon',
              intro: 'Ask the designer for six icon options, pick one, and add every version of it to your app.',
              steps: [
                {
                  text: 'In the same design tool, ask for icon options. No design tool? Ask your coding agent instead, and ask it to draw the icons as SVG files.',
                  prompt:
                    'Design an app icon for this app, in the same style as the design direction we picked. Give me six different options to choose from. Each icon should be a simple shape that is still clear at the smallest home screen size, with no small text. Show each option at full size and at home screen size, on a light and a dark background.',
                },
                {
                  text: 'Pick your favorite, and iterate on it until you love it. Then ask the designer for every version you need, and put them in your project.',
                  prompt:
                    'Look up what the icon requirements are in the Expo docs and create the app icons for iOS, Android, and web.',
                },
                {
                  text: 'Add the icons to your chat, and ask your agent to replace the icons in your app with them.',
                },
              ],
            },
          },
        ],
      },
      {
        heading: 'A favicon and a share image',
        paragraphs: [
          'Your app is on the web too. So it needs a favicon, the small icon in the browser tab, and a share image: the picture that shows up when someone pastes your link into a chat.',
          {
            task: {
              id: 'favicon-and-share-image',
              title: 'Add a favicon and a share image',
              intro: 'Make both from your new design, and add them to the web version of your app.',
              steps: [
                {
                  text: 'Ask the designer for a share image: a wide image with your app icon and your app name, in your new style.',
                },
                {
                  text: 'Add the share image to your chat, and ask your agent to add it and a favicon to the web version of your app.',
                },
              ],
            },
          },
        ],
      },
      {
        paragraphs: [
          {
            commit: 'ab072b2e2a1549c339d20da177963ab285b2399e',
            checkpoint: [
              'You have a design brief',
              'You picked one of four design directions',
              'Every screen of your app has the new design',
              'You picked an app icon from six options, with every version iOS and Android need',
              'Your web app has a favicon and a share image',
            ],
          },
        ],
      },
    ],
  },
  {
    slug: 'plan-and-build-the-rest-of-your-app',
    number: 9,
    title: 'Plan and build the rest of your app',
    body: 'Turn your shopping list into a home superapp',
    illustration: 'loop',
    illustrationLabel: 'A phone inside a loop of four stops for plan, build, review and run',
    content: [
      {
        paragraphs: [
          {
            summary: [
              'Pick your features',
              'Plan the rest of your app',
              'Build it one feature at a time',
            ],
          },
        ],
      },
      {
        heading: 'Pick your features',
        paragraphs: [
          "You've got a shopping list, a household to share it with, all of it on the web too, and a look of your own. That's the hard part done! Now let's make it a real home superapp.",
          "Here are some ideas you could try. Every home is different, so pick the ones you'd actually use, or come up with your own:",
          [
            'Chores: watering the plants, taking out the trash, vacuuming the stairs. Each one repeats, every few days or every week, and belongs to someone in the household.',
            'Home care: the things you do once a year and always forget, like servicing the furnace, changing the air filter, testing the smoke detectors, or cleaning the gutters.',
            'Bills and renewals: homeowners or renters insurance, internet, and anything else with a date when it renews or the price goes up.',
            'Meal plan: what you are eating this week, with a button that adds the ingredients to the shopping list.',
            'Home info: trash day, where the water shut-off valve is, and the number for the plumber. The things guests and new roommates always ask about. Skip real passwords: anyone with your invite code can see them.',
            'Warranties: what you bought, when, and when the warranty runs out, with a photo of the receipt.',
            'Decider wheel: spin it to pick at random, such as which movie to watch or what to have for dinner.',
          ],
          "Just three! It's really tempting to ask your agent for everything at once, and it will happily try. But a big plan is hard to check, and if something breaks, you won't know which feature did it. Three features you can finish and try on your phone beat ten half-built ones. Write the rest down for later.",
          'Keep it shared: everything you add should show up for the whole household, the same way your shopping list does. And keep it everywhere: every feature should work on iOS, Android, and the web.',
        ],
      },
      {
        heading: 'Plan the rest of your app',
        paragraphs: [
          'This is a bigger plan than your first one, so give your agent time. Use the app-plan skill again, with plan mode if your agent has it, the same way you planned your shopping list.',
          {
            task: {
              id: 'plan-the-rest',
              title: 'Plan your next features',
              intro: 'Use the app-plan skill to plan the features you picked.',
              steps: [
                {
                  text: 'If your agent has a plan mode, turn it on.',
                },
                {
                  text: 'Ask your agent to plan one of your features. Change it to the one you picked.',
                  prompt:
                    'Use the app-plan skill to make a plan for a decider wheel: it spins and picks an option at random, for things like which movie to watch or what to have for dinner. Do not change any code yet.',
                },
                {
                  text: 'Answer the questions your agent asks. Then read the plan: does it only have that one feature? Does each step say how you check it on your phone?',
                },
                {
                  text: 'When you are happy with the plan, say yes. Your agent writes the plan and the decisions into your project.',
                },
              ],
            },
          },
        ],
      },
      {
        heading: 'Build it one feature at a time',
        paragraphs: [
          "Don't build it all in one go. Build one feature, try it on your phone, and then move on to the next. If something goes wrong, you'll know which feature broke it.",
          {
            task: {
              id: 'build-the-rest',
              title: 'Design and build your feature',
              intro: 'Write a design spec, make the design, then build it from both.',
              steps: [
                {
                  text: 'Ask your agent for a design spec of the new screen.',
                  prompt:
                    'Write a design spec for the screen in the newest plan in docs/plans/, for an AI designer, in the style of docs/design/. Describe what the screen shows, its states, and its animations. Save it in docs/design/.',
                },
                {
                  text: 'Paste the spec into your design tool, the same way as in "Design". When you like the result, export the screen as PNG images into `docs/design/`.',
                },
                {
                  text: 'Ask your agent to build it from the plan, the spec, and the design.',
                  prompt:
                    'Build the newest plan in docs/plans/, one step at a time. Follow the design spec and the new designs in docs/design/. Tick off a step only when its checks pass, including the ones I do on my phone.',
                },
              ],
            },
          },
        ],
      },
      {
        paragraphs: [
          {
            commit: '9c80211a51a103ebcb75946ca5f3c368f3d8c067',
            checkpoint: [
              'You picked three features your household would use',
              'Your plan and decisions for them are in `docs/plans/` and `docs/decisions/`',
              'Each feature works on your phone and on the web, and is shared with your household',
            ],
          },
        ],
      },
    ],
  },

  {
    slug: 'your-own-build',
    number: 10,
    title: 'Your own build',
    body: 'Leave Expo Go',
    illustration: 'share',
    illustrationLabel:
      'One phone sharing the app to two smaller phones, one of them showing a QR code',
    content: [
      {
        paragraphs: [
          {
            summary: [
              'Leave Expo Go early',
              'Your first development build',
              'Run on a device',
              'Optional: add a home screen widget',
              'A dev app and a real app',
              'Let your agent talk to Expo',
            ],
          },
        ],
      },
      {
        heading: 'Leave Expo Go early',
        paragraphs: [
          "So far your app has lived in Expo Go, and that's been great for getting started. But Expo Go is one app for everyone, with a fixed set of native code inside. A library that is not in it, such as the one for home screen widgets, does not work in Expo Go. Your own app name and icon don't either.",
          'So leave Expo Go early, before you need to. A development build is your own version of Expo Go: your app, with your native code, and the same dev tools. You still change code and see it on your phone straight away.',
          "Expo Go also only runs your app while your computer is running the dev server. Your household can already use the web version at your `expo.app` address. But to give them the app on their phone, you need a build: your own app, with its own icon, that people install.",
          'How you make that build, and who can install it, depends on three things: which phone, which computer, and which developer accounts you have. Some routes are free, and some need a paid account.',
        ],
      },
      {
        heading: 'Your first development build',
        paragraphs: [
          'Start on your computer. If you set up the iOS Simulator or an Android emulator in "Green pastures", you can make a development build right there. It is free, and you need no developer account.',
          {
            task: {
              id: 'first-development-build',
              title: 'Make your first development build',
              intro: 'Build your app on your computer, and run it in the simulator or emulator.',
              steps: [
                {
                  text: 'Install the development client. It gives your build the same dev tools as Expo Go.',
                  command: 'npx expo install expo-dev-client',
                },
                {
                  text: 'Build your app and open it. The first build takes a few minutes.',
                  commands: [
                    { label: 'iOS Simulator (Mac only)', command: 'npx expo run:ios' },
                    { label: 'Android emulator', command: 'npx expo run:android' },
                  ],
                },
                {
                  text: 'Change some text, and see it change in the simulator or emulator, just like in Expo Go.',
                },
                {
                  text: 'Ask your agent to check your app in the development build from now on.',
                  prompt:
                    'Update AGENTS.md: check UI changes with agent-device in the development build on the simulator or emulator, not in Expo Go.',
                },
              ],
            },
          },
          'Now look in your project. There is a new `ios` or `android` folder: the native project for that platform. `npx expo run` made it from your app config, and it can make it again at any time.',
          {
            link: 'https://docs.expo.dev/develop/development-builds/introduction/',
            title: 'Development builds',
            description: 'Your own version of Expo Go',
          },
        ],
      },
      {
        heading: 'Run on a device',
        paragraphs: [
          'Pick your phone, your computer, and your account, and see every way to get your app onto a phone.',
          {
            diagram: 'share-your-app',
            caption:
              'Checked in November 2026 against the Expo, Apple, and Google docs. Prices and limits change, so check the links below before you pay for anything.',
          },
          "The short version: Android is free all the way until you publish to Google Play. On iPhone, a Mac lets you put your app on your own phone for free, but sharing it with anyone else needs the Apple Developer Program. If you're not sure yet, build first, and pay when you're ready to share. Want to publish by the end of the workshop? Create your Google Play Console account and join the Apple Developer Program today: verification can take days.",
          {
            task: {
              id: 'development-build-on-your-phone',
              title: 'Put your development build on your phone',
              intro: 'Pick your route, and ask your agent how to get the build onto your phone.',
              steps: [
                {
                  text: 'Ask your agent to talk you through the route you picked above. Only an iPhone, no Mac, and no Apple Developer Program? Stay on the simulator or emulator for now.',
                },
                {
                  text: 'Open your app in the development build on your phone, with your dev server running.',
                },
              ],
            },
          },
          {
            link: 'https://expo.dev/blog/apple-developer-program-explained-free-vs-paid',
            title: 'Apple Developer Program explained: free vs paid',
            description: 'What you can do on iPhone with each kind of account',
          },
          {
            link: 'https://docs.expo.dev/build/internal-distribution/',
            title: 'Internal distribution',
            description: 'Share a build with a link',
          },
          {
            link: 'https://expo.dev/pricing',
            title: 'Expo pricing',
            description: 'How many builds the free plan includes',
          },
        ],
      },
      {
        heading: 'Optional: add a home screen widget',
        paragraphs: [
          "Now for something Expo Go can't do: a widget on your home screen that shows how many things are left on your shopping list. `expo-widgets` builds it with Expo UI components, so you don't write any Swift or Kotlin. On iOS it uses WidgetKit. Android widgets are opt-in, with a smaller set of components.",
          {
            task: {
              id: 'home-screen-widget',
              title: 'Optional: add a home screen widget',
              intro: 'Add the widget, make a new development build, and put it on your home screen.',
              steps: [
                {
                  text: 'Ask your agent to plan the widget. Read the plan before you say yes.',
                  prompt:
                    'Make a plan for a home screen widget with expo-widgets that shows how many items are left on my shopping list.',
                },
                {
                  text: 'Let your agent build it, then make a new development build, the same way as before. The widget is native code, so your old development build does not have it.',
                },
                {
                  text: 'Add the widget to your home screen. Tick off an item in the app, go back to the home screen, and check that the number goes down.',
                },
              ],
            },
          },
          {
            link: 'https://docs.expo.dev/versions/latest/sdk/widgets/',
            title: 'Widgets',
            description: 'Home screen widgets and Live Activities with Expo UI',
          },
        ],
      },
      {
        heading: 'A dev app and a real app',
        paragraphs: [
          'You will make three kinds of builds of the same app:',
          [
            'Development: your own Expo Go. It has the dev tools, loads your code from your dev server, and goes only on your own phones. It never goes to a store.',
            'Preview: the real app, without dev tools, for your household or team to test. They install it with a link.',
            'Production: the build you send to the App Store and Google Play.',
          ],
          'You only need a new development build when the native side changes: a new native library, a change to the app config, or a new Expo SDK. Code changes still come straight from your dev server.',
          'One problem: a development build and a preview build of the same app replace each other on your phone. Give the development build its own name and app ID, and both fit side by side: "My Home App (Dev)" with `com.you.myhomeapp.dev` next to "My Home App" with `com.you.myhomeapp`.',
          {
            task: {
              id: 'app-variants',
              title: 'Give your development build its own name',
              intro: 'Set up app variants, and make a new development build.',
              steps: [
                {
                  text: 'Ask your agent to set up the variants.',
                  prompt:
                    'Set up app variants as in https://docs.expo.dev/build-reference/variants/, with a development and a preview variant next to the production app.',
                },
                {
                  text: 'Save `APP_VARIANT=development` as an environment variable for development, and pull it into `.env.local`. Then every build and dev server on your computer uses the development variant, and you never type it again.',
                  commands: [
                    {
                      label: 'Save it on EAS',
                      command:
                        'eas env:set --name APP_VARIANT --value development --visibility plaintext --environment development',
                    },
                    { label: 'Pull it', command: 'eas env:pull --environment development' },
                  ],
                },
                {
                  text: 'Make a new development build. It now sits next to the real app, as "My Home App (Dev)".',
                  commands: [
                    { label: 'iOS Simulator (Mac only)', command: 'npx expo run:ios' },
                    { label: 'Android emulator', command: 'npx expo run:android' },
                  ],
                },
              ],
            },
          },
          {
            link: 'https://docs.expo.dev/build-reference/variants/',
            title: 'App variants',
            description: 'Install a development and a production version on one device',
          },
        ],
      },
      {
        heading: 'Let your agent talk to Expo',
        paragraphs: [
          'Now you have an Expo account and your own builds, so your agent can work with Expo for you. The Expo MCP server gives your agent tools to list your builds, read build logs, run workflows, submit to the stores, and read the latest Expo docs. You ask in plain words, and your agent does the clicking around on expo.dev.',
          {
            task: {
              id: 'connect-expo-mcp',
              title: 'Connect the Expo MCP server',
              intro:
                'Add the Expo MCP server to your agent, sign in, and check your recent builds.',
              steps: [
                {
                  text: 'Add the Expo MCP server. If you installed the Expo plugin in "Your AI setup" (Claude Code, Codex, or Grok Build), the server is already there, so skip to the next step. For any other agent, use its command or the server URL, and see the Expo MCP docs for your agent.',
                  commands: [
                    {
                      label: 'Claude Code',
                      command: 'claude mcp add --transport http expo https://mcp.expo.dev/mcp',
                    },
                    {
                      label: 'Codex',
                      command: 'codex mcp add expo --url https://mcp.expo.dev/mcp',
                    },
                    {
                      label: 'Cursor, VS Code and other agents: the server URL',
                      command: 'https://mcp.expo.dev/mcp',
                    },
                  ],
                  link: {
                    href: 'https://docs.expo.dev/mcp/',
                    title: 'Expo MCP Server',
                    description: 'Setup steps for each agent, and the full list of tools',
                  },
                },
                {
                  text: 'Sign in with the same Expo account you used for your build. In Claude Code, run `/mcp`, pick expo, and sign in in the browser. Most other agents open the sign-in page when they first use the server. The [agent cheat sheet](/agent-cheat-sheet) has the steps for each agent.',
                },
                {
                  text: 'Ask your agent to check your recent builds.',
                  prompt:
                    'Use the Expo MCP server to check the recent builds for this project. If any of them failed, read the build logs and diagnose the error.',
                },
              ],
            },
          },
          'From now on, when a build or a workflow fails, ask your agent to look at it before you open the logs yourself.'
        ],
      },
      {
        paragraphs: [
          {
            commit: '74877b1e35119ea067479e68c0e7123694253a42',
            checkpoint: [
              'You know why to leave Expo Go, and which routes you can use',
              'Your app runs in a development build that you made on your computer',
              'You know the difference between development, preview, and production builds',
              'Your development build sits next to the real app, with its own name and ID',
              'If you added one, your home screen widget shows what is left on the list',
              'Your agent can check your builds through the Expo MCP server',
            ],
          },
        ],
      },
    ],
  },
  {
    slug: 'polish-your-app',
    number: 11,
    title: 'Polish your app',
    body: 'A security, UI, and logic review',
    illustration: 'polish',
    illustrationLabel:
      'A phone under a magnifying glass, next to a shield with a check mark and a checklist',
    content: [
      {
        paragraphs: [
          {
            summary: [
              'Why your app needs a review',
              'Run a security and logic review',
              'Run a design review',
              'Fix what matters',
            ],
          },
        ],
      },
      {
        heading: 'Why your app needs a review',
        paragraphs: [
          "Your agent has written a lot of code by now, and you haven't read all of it. That's fine! But before real people use your app, it's a good time to stop and check it.",
          "The trick is to ask for a review from a fresh pair of eyes. An agent reviewing its own work tends to like what it sees. So ask your agent to start a few subagents, each one an expert in one thing. Each starts fresh, looks at your app from its own angle, and they'll all come up with different ideas.",
          "We'll do two reviews, one after the other: one for security and logic, and one for design. They need different experts, and each report stays short enough to actually read.",
        ],
      },
      {
        heading: 'Run a security and logic review',
        paragraphs: [
          {
            task: {
              id: 'security-review',
              title: 'Review security and logic',
              intro:
                'Ask your agent to run expert reviewers in parallel, and collect what they find.',
              steps: [
                {
                  text: 'Ask your agent to run the review. It only writes a report, and changes nothing yet.',
                  prompt:
                    'Start two subagents, with different models if you can, and have them review this app for security and logic. Each one acts as an expert in app security. Check their findings yourself, and write the real ones to docs/reviews/security.md. Do not change any code.',
                },
                {
                  text: 'Read the report. Do you understand each finding? Ask your agent to explain any that you do not.',
                },
              ],
            },
          },
        ],
      },
      {
        heading: 'Run a design review',
        paragraphs: [
          {
            task: {
              id: 'design-review',
              title: 'Review the design',
              intro: 'Ask a second team of reviewers to look at your app the way your users will.',
              steps: [
                {
                  text: 'Ask your agent to run the review. Again, it only writes a report.',
                  prompt:
                    'Start two subagents, with different models if you can, and have them review the UI and UX of this app. Each one acts as an expert in mobile app design. Check their findings yourself, and write the real ones to docs/reviews/design.md. Do not change any code.',
                },
                {
                  text: 'Read the report with your app open on your phone. Do you agree with the top findings? Is anything there that you want to keep the way it is?',
                },
              ],
            },
          },
          'Bonus: models have blind spots, and a model from a different company has different ones. If you have a second agent, such as Codex or Gemini CLI next to Claude Code, ask it to run the same reviews, and compare what each one finds.',
        ],
      },
      {
        heading: 'Fix what matters',
        paragraphs: [
          "You don't have to fix everything. Security findings come first. Then pick what makes the biggest difference to the people using your app.",
          {
            task: {
              id: 'fix-review-findings',
              title: 'Fix the findings you picked',
              intro: 'Plan the fixes, build them, and check your app still works.',
              steps: [
                {
                  text: 'Ask your agent to plan the fixes, with plan mode if your agent has it. Change the list to the findings you picked.',
                  prompt:
                    'Make a plan to fix these findings from the reviews in docs/reviews/: all the security findings, and [the other findings you picked].',
                },
                {
                  text: 'Let your agent fix them. Then try every feature on your phone again: a fix should never break something that worked.',
                },
              ],
            },
          },
        ],
      },
      {
        paragraphs: [
          {
            commit: '8ccc4c4b69a25fe02b3433d038ea9914db201f7e',
            checkpoint: [
              'Your security and design reports are in `docs/reviews/`',
              'You fixed every security finding, or wrote down why not',
              'You fixed the design findings that matter most',
              'Every feature still works on your phone',
            ],
          },
        ],
      },
    ],
  },
  {
    slug: 'over-the-air-updates',
    number: 12,
    title: 'Over-the-air updates',
    body: 'Ship a fix without a new build',
    illustration: 'launch',
    illustrationLabel: 'A phone receiving an update from a cloud, next to a calm monitoring line',
    content: [
      {
        paragraphs: [
          {
            summary: [
              'What an update is',
              'Set up Expo Update',
              'Send your first update',
              'Check on your update',
            ],
          },
        ],
      },
      {
        heading: 'What an update is',
        paragraphs: [
          "A build takes a while, and once your app is in the stores, every new version goes through review. But most changes are only JavaScript: a new screen, a fixed bug, a better label. You can send those straight to your users' phones, without a new build. That's an over-the-air update.",
          'Your build has the native code inside it. An update replaces only the JavaScript and the images. So if a change adds a library with native code, it needs a new build. Expo Update uses a runtime version for this: an update only goes to builds with the same runtime version. With the fingerprint policy, the runtime version changes whenever the native code changes.',
          'Updates need a build, so they do not work in Expo Go. On Android, the free Expo Build link from "Your own build" is all you need. On iPhone, a build on your phone needs the Apple Developer Program. No Apple Developer Program and no Android phone? Install the Android preview build on the Android emulator instead.',
          {
            link: 'https://docs.expo.dev/eas-update/introduction/',
            title: 'Expo Update',
            description: 'What you can and cannot send in an update',
          },
        ],
      },
      {
        heading: 'Set up Expo Update',
        paragraphs: [
          {
            task: {
              id: 'set-up-expo-update',
              title: 'Set up Expo Update',
              intro: 'Set up Expo Update, then make one new build that can get updates.',
              steps: [
                {
                  text: 'Ask your agent to set up Expo Update.',
                  prompt: 'Set up Expo Update in this project.',
                },
                {
                  text: 'Check that the preview environment on EAS has every variable your app needs, such as `EXPO_PUBLIC_CONVEX_URL`. Updates use the preview and production environments, just like builds, so a missing variable is missing in the update too.',
                  command: 'eas env:list --environment preview',
                },
                {
                  text: 'Your current build has no idea about updates yet, so you need one new build with the preview profile. Build it on your computer, or with Expo Build in the cloud. A local build needs macOS or Linux, and Xcode for iOS. On iPhone, both need the Apple Developer Program, with your iPhone registered with `eas device:create`.',
                  commands: [
                    {
                      label: 'Android, on your computer',
                      command: 'eas build --platform android --profile preview --local --output preview.apk',
                    },
                    {
                      label: 'iOS, on your Mac',
                      command: 'eas build --platform ios --profile preview --local --output preview.ipa',
                    },
                    { label: 'Android, in the cloud', command: 'eas build --platform android --profile preview' },
                    { label: 'iOS, in the cloud', command: 'eas build --platform ios --profile preview' },
                  ],
                },
                {
                  text: 'Install the new build on your phone. A cloud build: open the link on expo.dev on your phone. A local Android build: plug in your phone and install the file. A local iOS build: plug in your iPhone, open Xcode, go to Window > Devices and Simulators, and add `preview.ipa` under Installed Apps.',
                  command: 'adb install preview.apk',
                },
              ],
            },
          },
        ],
      },
      {
        heading: 'Send your first update',
        paragraphs: [
          {
            task: {
              id: 'first-update',
              title: 'Send an update by hand',
              intro:
                'Change something you can see, send it as an update, and watch it arrive on your phone.',
              steps: [
                {
                  text: 'Change something small that you can see, such as the title of the Idea jar. Ask your agent, or change it yourself.',
                },
                {
                  text: 'Send the update to the `preview` channel, the one your build listens to, with the preview environment.',
                  command:
                    'eas update --channel preview --message "New Idea jar title" --environment preview',
                },
                {
                  text: 'On your phone, close the app completely and open it again. The app downloads the update in the background, so you might need to do it twice. Your change is there, with no new build!',
                },
              ],
            },
          },
          "On the free Expo plan, updates reach up to 1,000 monthly active users. That's plenty for your household! Updates are for your iOS and Android apps. Your web app doesn't need them: it changes as soon as you deploy. In the next section, we'll send updates automatically from a workflow.",
        ],
      },
      {
        heading: 'Check on your update',
        paragraphs: [
          'Once an update is out, you want to know how it is doing: how many people have it, and whether it crashes. The Expo skills you installed in "Your AI setup" can look that up for you.',
          {
            task: {
              id: 'check-your-update',
              title: 'Check how your update is doing',
              intro: 'Ask your agent for the numbers on your latest update.',
              steps: [
                {
                  text: 'Ask your agent about your update.',
                  prompt:
                    'Use the eas-update-insights skill to tell me how my latest update is doing: how many people launched it, how many crashes it had, and how many unique users it reached.',
                },
                {
                  text: 'Your household may be the only users so far, so the numbers are small. Check again after your next update.',
                },
              ],
            },
          },
        ],
      },
      {
        paragraphs: [
          {
            commit: 'ac6c675a7df9d988c7445b6d485b3bdda2008945',
            checkpoint: [
              'Your app has Expo Update, and a build on your phone that gets updates',
              'You sent an update by hand, and saw it on your phone',
              'Your agent can check how your update is doing with the Expo skills',
            ],
          },
        ],
      },
    ],
  },
  {
    slug: 'automate-with-github',
    number: 13,
    title: 'Automate with GitHub',
    body: 'Automatic, manual, and agent workflows with CI/CD',
    illustration: 'automate',
    illustrationLabel:
      'A push to a release branch starting an automatic build that sends the app to a phone',
    content: [
      {
        paragraphs: [
          {
            summary: [
              'Why automate',
              'Connect GitHub to Expo',
              'Deploy automatically',
              'Build when you ask',
              'Optional: build for the stores automatically',
              'Optional: send updates from a workflow',
              'Let an agent test or build your changes',
            ],
          },
        ],
      },
      {
        heading: 'Why automate',
        paragraphs: [
          "So far you've run every build, update, and deploy by hand, from your own computer. That works, but it's easy to forget a step, and your computer has to be on. CI/CD (continuous integration and continuous delivery) moves that work to the cloud: when something happens on GitHub, a workflow runs for you.",
          'We use Expo Workflows. A workflow is a YAML file in `.eas/workflows/` in your project. It says when to run (the trigger) and what to do (the jobs). You installed the Expo skills at the start of the course, and they include `eas-workflows`, so your agent knows how to write these files.',
          'We look at three kinds of triggers: automatic ones, which run when you push to a branch; manual ones, which run when you ask; and agent ones, where a coding agent does the work in the cloud and reports back.',
          {
            link: 'https://docs.expo.dev/eas/workflows/introduction/',
            title: 'Expo Workflows',
            description: 'What workflows are, and what they can do',
          },
        ],
      },
      {
        heading: 'Connect GitHub to Expo',
        paragraphs: [
          {
            task: {
              id: 'connect-github',
              title: 'Connect your repository',
              intro: 'Put your project on GitHub, and connect it to your Expo project.',
              steps: [
                {
                  text: 'Already on GitHub? Skip to the last step. If not, create a new private repository on GitHub. You need a GitHub account. Leave the repository empty: no README, no .gitignore, and no license.',
                  link: {
                    href: 'https://github.com/new',
                    title: 'Create a new repository',
                    description: 'On github.com',
                  },
                },
                {
                  text: 'Connect your project to the new repository, and push. Use the address that GitHub shows you. Have the GitHub CLI? `gh repo create my-home-app --private --source=. --push` does this step and the one before it.',
                  commands: [
                    {
                      label: 'Connect',
                      command: 'git remote add origin https://github.com/your-name/my-home-app.git',
                    },
                    { label: 'Push', command: 'git push -u origin main' },
                  ],
                },
                {
                  text: "Open your project's GitHub settings on expo.dev, install the Expo GitHub app, and connect your repository.",
                  link: {
                    href: 'https://docs.expo.dev/eas/workflows/get-started/#automate-workflows-with-github-events',
                    title: 'Automate workflows with GitHub events',
                    description: 'Connect a GitHub repository to your Expo project',
                  },
                },
              ],
            },
          },
        ],
      },
      {
        heading: 'Deploy automatically',
        paragraphs: [
          'Start with the website. Your web app and API routes do not need a build, so they can go live every time you push to `main`, including when you merge a pull request. No more deploy commands!',
          {
            task: {
              id: 'automatic-deploys',
              title: 'Deploy on every push to main',
              intro: 'Ask your agent to write the workflow, then push to main and watch it run.',
              steps: [
                {
                  text: 'Ask your agent to write the workflow.',
                  prompt:
                    'Use the eas-workflows skill to write a workflow that runs on every push to main, and deploys the app as the Deploying section in AGENTS.md describes: the Convex functions to production, then the web app and API routes to Expo Hosting, with the production environment. Validate it with eas workflow:validate.',
                },
                {
                  text: 'Change something small that you can see on the web, then commit and push to `main`. Open the Workflows page of your project on expo.dev, and watch the workflow run.',
                },
                {
                  text: 'When it is done, open your `expo.app` address. There is your change, and you did not run a single deploy command!',
                },
              ],
            },
          },
        ],
      },
      {
        heading: 'Build when you ask',
        paragraphs: [
          "Builds count on the free Expo plan, so start with a workflow that only runs when you ask. A workflow with a `workflow_dispatch` trigger never runs on its own. It only runs when you start it, from your terminal with `eas workflow:run`, or by asking your agent.",
          "This is how I ship my own gym app: one workflow that builds the app and submits it to TestFlight, and I run it when I'm ready for a new version.",
          {
            task: {
              id: 'manual-builds',
              title: 'Start a build yourself',
              intro: 'Add a workflow for each platform that only runs when you start it.',
              steps: [
                {
                  text: 'Ask your agent to write the workflow.',
                  prompt:
                    'Use the eas-workflows skill to write one workflow for each platform my app supports: .eas/workflows/build-preview-ios.yml and .eas/workflows/build-preview-android.yml. Each one has only a workflow_dispatch trigger, so it never runs on its own, and makes a build with the preview profile. Validate them with eas workflow:validate. Then commit and push them to main.',
                },
                {
                  text: 'Start one from your terminal, and check the Workflows page on expo.dev.',
                  commands: [
                    { label: 'iOS', command: 'eas workflow:run .eas/workflows/build-preview-ios.yml' },
                    {
                      label: 'Android',
                      command: 'eas workflow:run .eas/workflows/build-preview-android.yml',
                    },
                  ],
                },
                {
                  text: 'Or let your agent start it. With the Expo MCP server from "Your own build", your agent can run a workflow and check on it for you.',
                  prompt:
                    'Use the Expo MCP server to run the build-preview-android workflow on main. Tell me when the build is done, and give me the link to install it.',
                },
              ],
            },
          },
          'You can also start a workflow from GitHub, for example when a pull request gets a label. The workflow syntax page has every trigger.',
          {
            link: 'https://docs.expo.dev/eas/workflows/syntax/',
            title: 'Workflow syntax',
            description: 'Every trigger and job, with examples',
          },
        ],
      },
      {
        heading: 'Optional: build for the stores automatically',
        paragraphs: [
          'This workflow runs on its own: every time you push to a `release` branch, it makes production builds for iOS and Android. These are the builds you send to the App Store and Google Play. Nobody has to remember to make them.',
          'Why not build on every push to `main`? Because you push to `main` all the time, and every build counts. The free Expo plan has 15 Android and 15 iOS builds, and a build on every push would use them up in a day. So keep working on `main` as usual, and push to `release` only when you want a new version for the stores: `git push origin main:release`.',
          {
            task: {
              id: 'automatic-builds',
              title: 'Optional: build on every push to release',
              intro: 'Ask your agent to write the workflow, then push to release and watch it run.',
              steps: [
                {
                  text: 'Ask your agent to write the workflow.',
                  prompt:
                    'Use the eas-workflows skill to write .eas/workflows/build-production.yml. It runs on every push to the release branch, and only that branch, and makes builds with the production profile for the platforms my app supports, in parallel. It does not submit to the stores. Validate it with eas workflow:validate. Then add a line to AGENTS.md: pushing to release starts production builds, so never push to release unless I ask.',
                },
                {
                  text: 'Commit the workflow and push it to `main`. Nothing builds yet!',
                },
                {
                  text: 'Now push `main` to the `release` branch. Then open the Workflows page of your project on expo.dev, and watch it run!',
                  command: 'git push origin main:release',
                },
              ],
            },
          },
        ],
      },
      {
        heading: 'Optional: send updates from a workflow',
        paragraphs: [
          "In the last section, you sent an update by hand. Let's automate that too, for your preview builds. Most changes only touch JavaScript, so an update is enough, and it's much quicker, and it doesn't use up a build. Expo Workflows can check whether the native code changed: if it did, it makes a new build, and if not, it sends an update.",
          {
            task: {
              id: 'update-workflow',
              title: 'Optional: send an update on every push to preview',
              intro:
                'Set up your preview workflow, so a push sends an update unless the native code changed.',
              steps: [
                {
                  text: 'Ask your agent to change the workflow.',
                  prompt:
                    'Use the eas-workflows skill to write a workflow that runs on every push to the preview branch, and only that branch, or change the one I have. Use a fingerprint job to check whether the native code changed. If it changed, make a new build with the preview profile. If not, publish an update to the preview channel instead, with the same environment as my preview build. Validate it with eas workflow:validate. If AGENTS.md does not say it yet, add: never push to preview unless I ask.',
                },
                {
                  text: 'Change something small you can see again, commit, and push to `preview` with `git push origin main:preview`.',
                },
                {
                  text: 'Check the Workflows page on expo.dev: it sent an update, not a build. Close and open the app on your phone, and there is your change!',
                },
              ],
            },
          },
          {
            link: 'https://docs.expo.dev/eas/workflows/pre-packaged-jobs/',
            title: 'Pre-packaged jobs',
            description: 'The fingerprint, build, and update jobs',
          },
        ],
      },
      {
        heading: 'Let an agent test or build your changes',
        paragraphs: [
          'A heads-up first: **this part needs paid plans**. Agentic workflows run on Expo Simulators, which are not on the Free Expo plan, and your coding agent needs a paid plan or an API key too. I did not find a free way to do this today. So I\'ll show it to you as a demo: this is where building apps is going, and this is where it is today.',
          'An agentic workflow runs a coding agent for you, in the cloud. Expo has guides for four of them:',
          [
            'Agentic CI: a coding agent tests each pull request on a cloud simulator, and posts a verdict with screenshots and a recording on the pull request.',
            'Issue to PR: add the `agent` label to a GitHub issue, and a coding agent builds what the issue asks for and opens a pull request.',
            'Bug triage: a coding agent tries to reproduce a bug report from a GitHub issue or TestFlight feedback.',
            'QA swarm: several agents test your app at the same time, each with one flow on its own simulator.',
          ],
          'The agent never merges or ships anything. It brings back evidence, and you decide what to do with it. The cloud runner works with some coding agents: the setup guide lists which. If yours is not there, read along: the ideas are the same.',
          "Besides the paid plans, they need some setup: a token for your coding agent, and a robot user for Expo. If you have a paid plan, the task below is optional. Everyone else, watch the demo: the ideas are the same.",
          {
            task: {
              id: 'agentic-ci',
              title: 'Optional, paid plans: set up Issue to PR',
              intro:
                'Set up the Issue to PR workflow with your agent, and let it turn your next issue into a pull request.',
              steps: [
                {
                  text: 'Ask your agent to walk you through the setup. Some steps, such as creating tokens, are for you to do in your browser.',
                  prompt:
                    'Implement this workflow: https://docs.expo.dev/agentic-workflows/issue-to-pr/. Do the steps you can do yourself, and tell me exactly what to do for the ones you can not, such as creating tokens.',
                },
                {
                  text: 'Open a GitHub issue that asks for a small change, and add the `agent` label to it. Then wait for the agent to open a pull request.',
                },
              ],
            },
          },
          {
            link: 'https://docs.expo.dev/agentic-workflows/introduction/',
            title: 'Agentic workflows',
            description: 'Agentic CI, Issue to PR, Bug triage, and QA swarm',
          },
        ],
      },
      {
        paragraphs: [
          {
            commit: 'cb117cf3932262f64639339a205c39ad69743061',
            checkpoint: [
              'Your project is on GitHub, and connected to Expo',
              'A push to `main` deploys your web app and API routes',
              'You can start a preview build yourself, from your terminal or through your agent',
              'If you set it up, a push to `release` makes production builds',
              'If you set it up, a push to `preview` sends an update, or a new build when the native code changed',
              'You know what an agentic workflow can do for you',
            ],
          },
        ],
      },
    ],
  },
  {
    slug: 'before-you-submit',
    number: 14,
    title: 'Before you submit',
    body: 'Take a breath, and think about life after the first release',
    illustration: 'submit',
    illustrationLabel:
      'A phone with a Submit button and a cup of tea in front of it, with a version tag going from 1.0 to 1.1, a chart, a star and a message bubble around it',
    content: [
      {
        paragraphs: [
          {
            summary: [
              'Some people never upgrade',
              'Updates without a prompt',
              'Know what happens in your app',
              'Optional: ask for reviews, the right way',
            ],
          },
          'Your app is almost ready for the stores. Before you press Submit, take a breath. A website changes for everyone the moment you deploy. An app does not: once your first version is out there, some people will keep it for a long time. So a few things are much easier to add now than later.',
        ],
      },
      {
        heading: 'Some people never upgrade',
        paragraphs: [
          'After you publish your first version, some people will stay on it forever. Unlike a website, there is no way to make them upgrade, unless you build it into your app yourself.',
          'You can build it in. On Android, Google Play has an in-app updates API, which can download an update in the background, or block the app until the person updates. On iOS, a library can compare the version with the App Store and open the store page. `expo-in-app-updates` does both, and works with `npx expo install`:',
          {
            link: 'https://github.com/SohelIslamImran/expo-in-app-updates',
            title: 'expo-in-app-updates',
            description: 'In-app updates on Android, and an App Store check on iOS',
          },
          "But think back to the last time you saw an upgrade prompt. Probably mildly annoyed, right? Now imagine seeing it every week. It's good manners to use this very rarely, if at all, such as for a security fix or an API that no longer works. The rest of the time, accept that some people stay on older versions, and keep your API routes working for them.",
        ],
      },
      {
        heading: 'Updates without a prompt',
        paragraphs: [
          'Your app already gets over-the-air updates. By default, the app checks for an update when it starts, downloads it, and uses it the next time the app starts from cold. Nobody sees a prompt.',
          'You might be tempted to add a "New version available, reload now?" prompt for every fix. I recommend against it: let updates load in the background and apply at the next launch. It interrupts nobody.',
          "Also remember what updates are for: fixes and small changes. Anything that changes what your app is, or what it does, should go through a new build and a real store review.",
        ],
      },
      {
        heading: 'Know what happens in your app',
        paragraphs: [
          "Once strangers use your app, you can't watch over their shoulder. Three kinds of tools tell you what happens:",
          [
            'Crash and error reports: what broke, on which device, and in which version.',
            'Performance monitoring: how fast the app starts, and how fast each screen shows.',
            'Analytics: which features people use.',
          ],
          'Add the ones you want before your first release, so even your first users are covered. Pick by what you need and what it costs. The usual suspects (checked on 30 November 2026, and prices change):',
          [
            'Expo Observe: launch times, screen times, and custom events. Error and crash reports are in preview. The Free plan has 100,000 events a month.',
            'Sentry: crash and error reports, and performance. The free Developer plan has 5,000 errors a month, for one user.',
            'Firebase Crashlytics and Analytics: no cost. They need React Native Firebase, which needs a development build.',
            'PostHog: analytics, with the first 1,000,000 events a month free, and no credit card.',
          ],
          'Whatever you add, update your privacy policy and the store forms to match. If it adds native code, such as React Native Firebase, make a new development build too. Your agent can check that for you in "Ship to the stores".',
        ],
      },
      {
        heading: 'Optional: ask for reviews, the right way',
        paragraphs: [
          "If you don't ask for reviews, you'll get very few, and the people most likely to write one without being asked are the unhappy ones. So ask, but ask well.",
          [
            'Ask after the person has done something that went well, such as finishing their shopping list. Not when the app opens, and not in the middle of a task.',
            'Use the system prompt, from `expo-store-review`. Apple shows it at most three times in 365 days, and Google has its own limit, so you get few chances.',
            'Do not ask "Do you like the app?" first, and then send only the happy people to the store. Apple\'s rules forbid it, and Google\'s docs say not to.',
            'Do not show it from a button: the system may not show the prompt at all. For a "Rate this app" button, open your store page instead.',
          ],
          'Also give people a way to reach you without the store: a "Send feedback" link on your settings screen. A feature request or a bug report in your inbox is much more useful than a one star review.',
          {
            task: {
              id: 'reviews-and-feedback',
              title: 'Optional: ask for reviews, and add a feedback link',
              intro: 'Pick a good moment for the review prompt, and give people another way to reach you.',
              steps: [
                {
                  text: 'Ask your agent to add the review prompt and the feedback link.',
                },
                {
                  text: '`expo-store-review` is native code, so make a new development build first, the same way as before. Then check the feedback link on your phone. In TestFlight, `isAvailableAsync()` returns false, so testers there do not see the review prompt.',
                },
              ],
            },
          },
          {
            link: 'https://docs.expo.dev/versions/latest/sdk/storereview/',
            title: 'StoreReview',
            description: 'When and how to ask for a store review',
          },
        ],
      },
      {
        paragraphs: [
          {
            checkpoint: [
              'You decided if your app ever asks people to upgrade',
              'Updates load in the background, with no prompt',
              'You picked crash reporting, monitoring, and analytics, or decided to wait',
              'If you added them, your app asks for a review at a good moment, and has a feedback link',
            ],
          },
        ],
      },
    ],
  },
  {
    slug: 'marketing-assets',
    number: 15,
    title: 'Marketing assets',
    body: 'Your web pages, screenshots, and store banner',
    illustration: 'marketing',
    illustrationLabel:
      'A fan of store screenshots in front of a wide store banner, next to a small website window',
    content: [
      {
        paragraphs: [
          {
            summary: [
              'What the stores ask for',
              'Add your store pages',
              'Take your screenshots with an agent',
              'Design your Google Play banner',
            ],
          },
        ],
      },
      {
        heading: 'What the stores ask for',
        paragraphs: [
          'Before you can submit your app, both stores want a few things that are not your app. Here\'s what you\'ll probably need:',
          [
            'A privacy policy URL: both stores need one. Google Play also wants a link to it inside your app.',
            'A support URL: the App Store needs one, and it must lead to a way to contact you.',
            'A way to delete data: Apple wants your privacy policy to say how people can ask you to delete their data, and Google Play asks about it in the data safety form.',
            'If your app includes login, you also need to provide a way to delete your account from inside the app.',
            'Screenshots: the App Store needs iPhone screenshots for the largest iPhone size, currently 6.9 inch. Google Play needs 2 to 8 phone screenshots.',
            'A feature graphic: Google Play needs a 1024 by 500 pixel banner. The App Store needs no banner, but they\'ve added an option for it recently.',
            'A 512 by 512 pixel icon for Google Play. You can export it from the icon you designed.',
          ],
          "However what is needed changes over time, and when new phones are released, so your best bet is to actually check on the store pages yourself."
        ],
      },
      {
        heading: 'Add your store pages',
        paragraphs: [
          'You already have a website: your app, on the web, at your `expo.app` address. So your store pages can be screens in your app. People find them in the app, on your settings screen, and the stores link to the same screens on the web, at addresses like `my-home-app.expo.app/privacy`. No HTML files, and no separate website!',
          'Your privacy policy also covers deleting data. You already have the "Delete household data" button from "Add a database". Add an email address for anyone who would rather ask you, and that covers both stores.',
          'One catch with email: how do you know the person who emails you is really in that household? Your app has no accounts, so an email address proves nothing. Ask them to send the invite code from the settings screen, which only the household has. The button is still the easiest path, because the phone already holds the household ID.',
          'If your app does not have web support, or you only deploy API routes, you can make a second small website just for these pages. For example, my Cadence app is a monorepo, with the app and a small Expo Router website side by side:',
          {
            link: 'https://github.com/kadikraman/cadence',
            title: 'Cadence',
            description: 'An app and its website in one monorepo, in apps/cadence and apps/marketing',
          },
          {
            task: {
              id: 'host-store-pages',
              title: 'Add your store pages',
              intro: 'Plan the pages with your agent, build them, and deploy them.',
              steps: [
                {
                  text: 'Ask your agent to plan the pages. Read the plan carefully: the privacy policy has to match what your app really does. Then let your agent build it.',
                  prompt:
                    'I want to add support and privacy pages for my app. Research what they need to contain, and make a plan for the content.',
                },
                {
                  text: 'Commit and push to `main`. Your deploy workflow from "Automate with GitHub" puts the new pages live. Watch it finish on the Workflows page on expo.dev.',
                },
                {
                  text: 'Open `/privacy` and `/support` on your `expo.app` address in a private browser window, where you have no household. The text should show straight away. Save the two URLs: you need them for the store forms.',
                },
              ],
            },
          },
        ],
      },
      {
        heading: 'Take your screenshots with an agent',
        paragraphs: [
          'Your agent can drive your app and take the screenshots for you. We\'ll use agent-device again, from "Give your agent eyes".',
          'A real phone works too, but it needs more setup: on iPhone, a Mac with Xcode and signing; on Android, `adb`. A simulator or emulator is the easiest start, and it can be set to the exact screen size the store wants.',
          "And screenshots look much better with a full household than an empty list! So first, let's give your agent some fake data to show.",
          {
            task: {
              id: 'take-screenshots',
              title: 'Take your store screenshots',
              intro:
                'Fill your app with sample data, let your agent take the screenshots, and size them in your design tool.',
              steps: [
                {
                  text: 'Start your dev server with `npx expo start --no-dev --minify`, so no developer tools show in the screenshots. Then ask your agent to fill your app with sample data and take the screenshots. No Mac? Skip the iOS screenshots for now.',
                  prompt:
                    'Fill a new demo household with friendly, believable sample data for every feature of my app, and never touch a real household. Then use agent-device to take 5 screenshots of the screens that show off the app best, with a clean status bar, and save them in marketing/screenshots/.',
                },
                {
                  text: 'Look through the screenshots. Anything that looks off, such as a typo in the sample data, ask your agent to fix and take again.',
                },
                {
                  text: 'Take the screenshots to your design tool, and make them the sizes the App Store and Google Play ask for. The sizes change when new phones come out, so check the latest requirements on the store pages first. While you are there, give them a caption and a background in the style of your app, such as "Your whole home, in one app".',
                },
              ],
            },
          },
          {
            link: 'https://docs.expo.dev/agents/agent-device/',
            title: 'agent-device',
            description: 'Let your agent use your app on a simulator or a device',
          },
        ],
      },
      {
        heading: 'Design your Google Play banner',
        paragraphs: [
          {
            task: {
              id: 'feature-graphic',
              title: 'Design your feature graphic',
              intro: 'Ask your design tool for a banner, and export it with your Play icon.',
              steps: [
                {
                  text: 'In your design tool, ask for the banner.',
                  prompt:
                    'Design a Google Play feature graphic for my app, in the same style as the app and its icon: 1024 by 500 pixels, PNG or JPEG with no transparency. Show the app name and one short line about what it does. Keep the important parts away from the edges. Give me three options.',
                },
                {
                  text: 'Pick one and export it. Export your icon at 512 by 512 pixels too, and put both in `marketing/`.',
                },
              ],
            },
          },
          {
            link: 'https://support.google.com/googleplay/android-developer/answer/9866151',
            title: 'Google Play preview assets',
            description: 'Sizes and rules for the icon, the feature graphic, and screenshots',
          },
          {
            link: 'https://developer.apple.com/help/app-store-connect/reference/app-information/screenshot-specifications',
            title: 'App Store screenshot specifications',
            description: 'Every screenshot size the App Store accepts',
          },
        ],
      },
      {
        paragraphs: [
          {
            commit: 'b39867d2a59ccf8ca5d166208d75f3f1535e3fa9',
            checkpoint: [
              'Your privacy policy and support pages are live on `expo.app`',
              'Your app links to the privacy policy',
              'You have screenshots of your app with sample data',
              'You have a feature graphic and a 512 pixel icon for Google Play',
            ],
          },
        ],
      },
    ],
  },
  {
    slug: 'ship-to-the-stores',
    number: 16,
    title: 'Ship to the stores',
    body: 'The final touches, then out into the world',
    illustration: 'ship',
    illustrationLabel: 'A rocket rising past five stars',
    content: [
      {
        paragraphs: [
          {
            summary: [
              'The road to the store',
              'What you fill in for the App Store',
              'What you fill in for Google Play',
              'Submit your app',
            ],
          },
        ],
      },
      {
        heading: 'The road to the store',
        paragraphs: [
          "You don't go straight from your phone to the store. Both stores have steps in between, so you can test with more and more people first. Each step reaches more people, and has more review.",
          {
            diagram: 'store-tiers',
            caption:
              'Checked in November 2026 against the Apple and Google docs. Limits and rules change, so check the links below.',
          },
          "Heads up for Google Play: if you made a personal account after November 13, 2023, you can't publish to everyone straight away. You first need 12 testers in a closed test for 14 days in a row. So find your testers early! Your household, your friends, and the people at this workshop all count.",
          'To submit to Google Play, create a Google Play Console account as early as you can. Verification can take up to a week. To submit to the App Store, join the Apple Developer Program.',
          {
            link: 'https://developer.apple.com/testflight/',
            title: 'TestFlight',
            description: 'Internal and external testing on iOS',
          },
          {
            link: 'https://support.google.com/googleplay/android-developer/answer/9845334',
            title: 'Google Play testing tracks',
            description: 'Internal, closed, and open testing',
          },
          {
            link: 'https://support.google.com/googleplay/android-developer/answer/14151465',
            title: 'Google Play testing requirements',
            description: 'The 12 testers for 14 days rule for new personal accounts',
          },
        ],
      },
      {
        heading: 'What you fill in for the App Store',
        paragraphs: [
          'Your marketing assets cover the pictures and the links. App Store Connect also asks for these:',
          [
            'Name, and a subtitle of up to 30 characters',
            'Description, keywords, and a category',
            'Screenshots, from "Marketing assets"',
            'Privacy policy URL and support URL, from "Marketing assets"',
            'App privacy: what data your app collects, and what it uses it for',
            'Age rating: a short questionnaire',
            'Copyright, and content rights: whether your app shows content that belongs to someone else',
            'Price and availability: free, and in which countries',
            'App review information: notes on anything that is not obvious, such as how to join a household with an invite code',
          ],
        ],
      },
      {
        heading: 'What you fill in for Google Play',
        paragraphs: [
          'Play Console splits it into the store listing and the app content:',
          [
            'Store listing: app name, short description, full description, icon, feature graphic, and screenshots',
            'Privacy policy URL, from "Marketing assets"',
            'Ads: whether your app shows ads',
            'App access: your app has no sign in, so the reviewer can open all of it',
            'Content rating: a questionnaire',
            'Target audience and content: the age groups your app is for',
            'Data safety: what data your app collects and shares, and how people can delete it',
          ],
          "That's a lot of forms! Write the store text yourself, so it sounds like you and not like every other app. Your agent is still useful here: it can check your spelling, the length limits, and that your answers match what your app really does.",
        ],
      },
      {
        heading: 'Submit your app',
        paragraphs: [
          {
            task: {
              id: 'submit-to-the-stores',
              title: 'Submit your app',
              intro:
                'Fill in the forms yourself, check them, and send your app for review.',
              steps: [
                {
                  text: 'Go through the forms in App Store Connect and Play Console yourself, and write the store text in your own words.',
                },
                {
                  text: 'Check your text before you send it. Check the spelling, and each field against the App Store and Google Play length limits. Check that your privacy and data safety answers match what your app really collects, and that your review notes explain how households and invite codes work.',
                },
                {
                  text: 'Check that `eas.json` has a `production` profile for store builds, with the `production` environment, and that the build number goes up with each build, such as with `autoIncrement`.',
                },
                {
                  text: 'Build and submit with Expo Build and Expo Submit. For Google Play, create the app in Play Console first, and Expo Submit needs a Google service account key: the Expo Submit docs below show how (you can always download the aab and upload manually).',
                  commands: [
                    {
                      label: 'App Store',
                      command: 'eas build --platform ios --profile production --auto-submit',
                    },
                    {
                      label: 'Google Play',
                      command: 'eas build --platform android --profile production --auto-submit',
                    },
                  ],
                },
                {
                  text: 'Send it to testers first. On iOS, that is TestFlight. On Google Play, the first upload goes to internal testing, so in Play Console, promote it to a closed test and invite your testers. When you are ready, send it for review. Fingers crossed!',
                },
              ],
            },
          },
          {
            link: 'https://docs.expo.dev/submit/introduction/',
            title: 'Expo Submit',
            description: 'Upload your builds to the App Store and Google Play',
          },
        ],
      },
      {
        paragraphs: [
          {
            checkpoint: [
              'You know the testing steps on each store, and where your app is now',
              'You filled in the store forms, in your own words',
              'Your app is with testers, or in review',
            ],
          },
        ],
      },
    ],
  },
];

// What you have at the end of the course, under the last section on the home page.
export const finish = 'Your app, ready for the stores.';

export function findSection(slug: string) {
  return sections.find((section) => section.slug === slug);
}


