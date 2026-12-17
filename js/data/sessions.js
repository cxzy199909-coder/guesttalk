/**
 * ─────────────────────────────────────────────────────────────
 *  GUEST SESSIONS — the single source of truth for the site.
 * ─────────────────────────────────────────────────────────────
 *  To add a new guest speaker:
 *    1. Copy one object in `sessions` below and edit the fields.
 *    2. Give it a unique `id` (used in the URL: #/session/<id>).
 *    3. Add one or more games. `type` must be one of the engines in
 *       js/games/registry.js: "quiz" | "sequence" | "match" | "sort".
 *  The tab bar, the session list, the home page and the game
 *  rounds all update automatically — no other file needs editing.
 */

export const course = {
  name: 'Digital Platforms Test Drive',
  school: 'ESSEC Business School Asia-Pacific',
  programme: 'MMD',
  term: 'October 2026 term',
  lecturer: 'Madina Kalyayeva',
  /** Photo behind the home-page headline. Swap `src` for 'images/your-photo.jpg' to use your own. */
  heroImage: {
    src: 'https://images.unsplash.com/photo-1492538368677-f6e0afe31dcc?auto=format&fit=crop&w=2000&q=70',
    credit: 'Photo: Mikael Kristenson / Unsplash',
    creditUrl: 'https://unsplash.com/photos/high-angle-photography-of-group-of-people-sitting-at-chairs-3aVlWP-7bg8',
  },
};

/**
 * The people behind the site, shown on the About page.
 * Leave `creator` as null to hide that card; fill it in to show it.
 */
export const people = {
  lecturer: {
    name: 'Madina Kalyayeva',
    initials: 'MK',
    photo: 'images/speakers/madina-kalyayeva.jpg',
    role: 'Lecturer, Digital Platforms Test Drive · ESSEC Business School Asia-Pacific',
    short: 'Award-winning marketer with 15+ years across the UK, Middle East and Singapore; brings industry voices into class.',
    bio: 'An award-winning marketing and communications professional with over 15 years of international experience across advertising, PR, publishing, luxury, hospitality and aviation, built across the UK, the Middle East and Singapore. Madina is Managing Director and Partner of Tilt Creative Agency, sits on the board of RSVP PR & Lifestyle Communication Agency, and has been recognised as one of Asia’s Top 100 Business Leaders and one of Singapore Business Review’s Top 10 Hottest Ad Executives and Marketers Under 40. She joined ESSEC as a lecturer in 2024 and is an ESSEC Executive MBA graduate.',
    tags: ['15+ years in marketing', 'UK · Middle East · Singapore', 'Effie Award winning agency', 'IAS Upstart of the Year'],
    link: 'https://www.linkedin.com/in/madinak',
  },
  creator: {
    name: 'Chenxi (Celeste) Wang',
    initials: 'CW',
    photo: 'images/speakers/celeste-wang.jpg',
    role: 'MSc Marketing Management & Digital (MMD) · ESSEC Business School Asia-Pacific',
    short: 'MMD student at ESSEC Singapore, into consumer insights and data; turned each guest talk into a game.',
    bio: 'Celeste is an MMD student at ESSEC Business School in Singapore, with a marketing background from Jiangsu University and a passion for turning consumer insights and data into marketing decisions. Her work spans consumer research and analytics (from large-scale surveys to text mining with Python, NLP and SPSS), agency work, platform user operations and a brand project for a century-old craft brand that won three national-level competition awards. She built GuestTalk to turn every guest session into something classmates can revisit, replay and actually remember.',
    tags: ['Marketing strategy', 'Consumer insights', 'Business analytics', 'Python · SPSS', 'Mandarin · English'],
    link: 'https://www.linkedin.com/in/chenxi-wang-6596b3431',
  },
};

export const sessions = [
  /* ───────────────────────── #1 LaunchLab ───────────────────────── */
  {
    id: 'launchlab-vibe-coding',
    tabLabel: 'LaunchLab',
    date: 'Fri 9 Oct 2026',
    courseSession: 'Session 2',
    title: 'Vibe Coding: From Prompt to Live Website',
    subtitle: 'Claude Design, Claude Code, GitHub and Vercel',
    speaker: {
      name: 'LaunchLab',
      members: ['Yibo Yang', 'Nirvan Anand', 'Rishabh Modi'],
      memberPhotos: ['images/speakers/yibo-yang.jpg', null, 'images/speakers/rishabh-modi.jpg'],
      memberLinks: ['https://www.linkedin.com/in/yiboyang8', 'https://www.linkedin.com/in/nirvan-anand-597133407', 'https://www.linkedin.com/in/rishabh-modi-2b0b06307'],
      role: 'Student builders · Singapore American School',
      shortBio:
        'A student team who build real apps with AI. They walked the class through designing, building and shipping a website in a single session, with no coding background needed.',
      bio:
        'LaunchLab is a team of student builders (Yibo Yang, Nirvan Anand and Rishabh Modi) who showed the class how to go from a plain-English prompt to a live, shareable website using Claude Design, Claude Code, GitHub and Vercel. They closed with the challenge this site answers: build a tab for every guest session, each with a game that helps the lesson stick.',
      tags: ['Claude Design', 'Claude Code', 'GitHub', 'Vercel', 'Supabase'],
    },
    recap: [
      'A three-part crash course in shipping something real. Part 1 covered the build loop: design the front end first in Claude Design, use “Handoff to Claude Code” to turn it into working files, then launch.',
      'Part 2 explained where code lives (GitHub) and how it becomes a website (Vercel). Part 3 looked at what a basic site still can’t do, like remembering users or showing live data, and introduced Supabase for logins and databases.',
    ],
    takeaways: [
      { title: 'Prompt like a brief, not a wish', text: '“Create a website for my course” gets a generic result. Give a role, goal, audience, design style, the pages you need, key features and the outputs you expect.' },
      { title: 'Design first, then build', text: 'Claude Design builds the visual shell without code. The “Handoff to Claude Code…” option in the Share menu sends it to Claude Code, which turns it into real files.' },
      { title: 'GitHub stores, Vercel serves', text: 'GitHub keeps every file and every version. Vercel reads the repo, builds the site and hosts it at a public link that updates every time you push.' },
      { title: 'Commit ≠ push', text: 'A commit saves a snapshot on your computer. A push sends it to GitHub. A pull request asks teammates to review before changes are merged.' },
      { title: 'Three files, three jobs', text: 'index.html holds the words and structure, styles.css holds the look, script.js holds the behaviour when someone clicks or types.' },
      { title: 'Static sites forget', text: 'On its own a site can’t remember users or fetch live data. A backend such as Supabase adds sign-up, log-in and a database.' },
    ],
    highlights: [
      { value: '3', label: 'steps in the workflow: Design → Build → Deploy' },
      { value: '0', label: 'manual uploads once GitHub is linked to Vercel' },
      { value: '1', label: 'preview link for every pull request' },
    ],
    quote: {
      text: 'GitHub stores your code. But nothing there is a website yet. Vercel turns that code into one.',
      by: 'LaunchLab',
    },
    games: [
      {
        id: 'ship-it',
        type: 'sequence',
        title: 'Ship It!',
        blurb: 'Put the vibe-coding workflow in order, from first idea to live link.',
        items: [
          'Write a detailed prompt: role, goal, audience, style, pages',
          'Design the front end in Claude Design',
          'Share → “Handoff to Claude Code…”',
          'Claude Code builds the real website files',
          'Commit: save a snapshot with a short message',
          'Push the commit up to your GitHub repo',
          'On Vercel: New Project → Import Git Repository',
          'Click Deploy and share your live link',
        ],
      },
      {
        id: 'git-lingo',
        type: 'match',
        title: 'Git Lingo',
        blurb: 'Match each GitHub term to what it actually does.',
        pairs: [
          { term: 'Fork', def: 'Make your own copy of someone else’s repo on your account, so you can change it without touching the original.' },
          { term: 'Clone', def: 'Copy a repo from GitHub down onto your computer so you can edit the files locally.' },
          { term: 'Commit', def: 'Save a snapshot of your changes with a short note. It stays on your computer, not on GitHub yet.' },
          { term: 'Push', def: 'Send the commits saved on your computer up to GitHub so the online copy is up to date.' },
          { term: 'Pull request', def: 'Propose your changes and ask teammates to review them before they join the main project.' },
          { term: 'Merge', def: 'Approve a pull request and combine its changes into the main version of the project.' },
        ],
      },
      {
        id: 'which-file',
        type: 'quiz',
        title: 'Which File?',
        blurb: 'Quick-fire questions on files, deploying and what a site can’t do alone.',
        questions: [
          { q: 'You want to change the words on your main button. Which file do you open?', options: ['index.html', 'styles.css', 'script.js', 'README.md'], answer: 0, explain: 'index.html holds the words and structure: every heading, button and paragraph.' },
          { q: 'Now you want that button to be orange. Which file?', options: ['index.html', 'styles.css', 'script.js', 'vercel.json'], answer: 1, explain: 'styles.css controls the look: colours, fonts, spacing and how it changes on a phone.' },
          { q: 'And to make it do something when clicked?', options: ['index.html', 'styles.css', 'script.js', 'package.json'], answer: 2, explain: 'script.js holds the behaviour: what happens when someone clicks, types or hits submit.' },
          { q: 'What’s the real difference between GitHub and Vercel?', options: ['GitHub stores the code; Vercel builds and hosts it at a public link', 'GitHub hosts the website; Vercel stores the code', 'They do the same thing', 'Vercel writes the code for you'], answer: 0, explain: 'GitHub stores every file and version. Vercel reads the repo, builds the site and hosts it.' },
          { q: 'Your repo is linked to Vercel and you push a new commit. What happens?', options: ['Nothing until you re-upload the files', 'Vercel rebuilds and updates the live site automatically', 'GitHub emails your teacher', 'The site goes offline'], answer: 1, explain: 'Once linked, every push triggers a fresh build. No manual uploading, ever.' },
          { q: 'Your Wordle clone forgets every player when they close the tab. What fixes that?', options: ['A bigger styles.css', 'A backend like Supabase for logins and a database', 'Pushing more often', 'Making the repo private'], answer: 1, explain: 'A static site only knows its own files. Supabase adds authentication and a database.' },
          { q: 'When you log in, the site hands your browser a token. What is it?', options: ['Your password, saved in plain text', 'A temporary “sticker” that says who you are on each request', 'A permanent copy of the database', 'A crypto coin'], answer: 1, explain: 'The token lets the site recognise you without re-asking for your password. It expires on its own; logging out throws it away.' },
          { q: 'Which prompt will get the better website?', options: ['“Create a website for my course.”', '“Make it nice.”', 'One that sets a role, goal, audience, design style, pages and outputs', '“Website. Modern. Fast.”'], answer: 2, explain: 'Detailed prompts work like a brief: the more context you give, the closer the first draft lands.' },
        ],
      },
    ],
  },

  /* ───────────────────────── #2 Nick Goh ───────────────────────── */
  {
    id: 'nick-goh-ai-marketing-team',
    tabLabel: 'Nick Goh',
    date: 'Fri 30 Oct 2026',
    courseSession: 'Session 4',
    title: 'Building an AI Marketing Team',
    subtitle: 'A lite agentic workflow with Claude',
    speaker: {
      name: 'Nick Goh',
      initials: 'NG',
      photo: 'images/speakers/nick-goh.jpg',
      link: 'https://www.linkedin.com/in/thedigitalkaypoh',
      role: 'CMO, Yellow Pages Singapore · CEO, INSPIRO Consulting',
      shortBio:
        'Marketing strategist and AI practitioner leading Yellow Pages Singapore and YP Academy into an AI-driven training & MarTech ecosystem. Former agency leader at Lowe & Partners and Euro RSCG.',
      bio:
        'Nick Goh is CEO of INSPIRO Consulting, CMO of Yellow Pages Singapore and Marketing Lead at YP Academy. He has led agencies across Lowe & Partners, Euro RSCG (now Havas) and local shops, working with brands such as SAP, Red Hat, Prudential and UOB. He holds an MSc in Marketing (Distinction) from King’s College London, is a Fellow of the Chartered Institute of Marketing (UK), trains at SMU Academy and SUTD Academy, and has judged the Effie Awards Singapore and the Singapore Media Awards.',
      tags: ['Claude Projects', 'Skills', 'Scheduled tasks', 'Higgsfield', 'Agent workflows'],
    },
    recap: [
      'Nick opened with a hard truth: AI transformation is a people problem, not a tool problem. Then he showed what the alternative looks like, live.',
      'Inside one Claude Project he built a small “AI marketing team”: a planning team (Brief Writer, Brief Validator, Strategist) and a production team (Designer / Art Director, Copywriter, Reviewer), each powered by a reusable skill. A scheduled email trigger starts the Marketing Brief Builder, work moves down a handoff chain with a human approval in the middle, key visuals come from Higgsfield, and a Creative Score skill rates the output. The demo case was a fictional Louis Vuitton “Terra” handbag launch in Singapore, built for teaching.',
    ],
    takeaways: [
      { title: 'It’s a people problem', text: '96% of CMOs say they are transforming with AI, yet only about 8% run campaigns with connected agents. Culture, managers and talent practices explain 67% of the impact.' },
      { title: 'Split the work into agent jobs', text: 'Planning: Brief Writer → Brief Validator → Strategist. Production: Designer / Art Director → Copywriter → Reviewer. Each job is a reusable skill.' },
      { title: 'Fresh eyes, fresh chat', text: 'The Brief Validator critiques the draft in a new chat, so it isn’t biased by the conversation that wrote it.' },
      { title: 'Keep a human in the chain', text: 'After the Strategist shapes the Big Idea, you approve it and save it to the knowledge base before any production starts.' },
      { title: 'Automate the start', text: 'A scheduled email trigger runs the Marketing Brief Builder daily, so new briefs arrive without anyone pressing go.' },
      { title: 'Redesign, don’t bolt on', text: 'The 6-step roadmap: map the work, group it into agent jobs, redesign the workflow, start small, upskill & govern, then measure.' },
    ],
    highlights: [
      { value: '32%', label: 'of marketers get formal AI training at work' },
      { value: '86%', label: 'of Singapore workers use AI at work, but only 37% had AI training last year' },
      { value: '21%', label: 'of companies have redesigned any workflow' },
      { value: '75%', label: 'of CMOs are moving to small pods built around goals' },
    ],
    quote: {
      text: 'Building an AI marketing team is a people problem, not a tool problem.',
      by: 'Nick Goh, Yellow Pages Singapore',
    },
    games: [
      {
        id: 'whos-on-the-team',
        type: 'sort',
        title: 'Who’s on the Team?',
        blurb: 'Each card is a job from Nick’s workflow. Send it to the right team.',
        buckets: [
          { id: 'plan', label: 'Planning team', emoji: '🧭' },
          { id: 'prod', label: 'Production team', emoji: '🎨' },
          { id: 'you', label: 'You (the human)', emoji: '🙋' },
        ],
        items: [
          { text: 'Drafts the brief from the Project’s context', bucket: 'plan', explain: 'That’s the Brief Writer, first agent on the planning team.' },
          { text: 'Critiques the brief in a fresh chat and lists top fixes', bucket: 'plan', explain: 'That’s the Brief Validator. New chat, fresh eyes.' },
          { text: 'Digests the validated brief and develops the Big Idea', bucket: 'plan', explain: 'That’s the Strategist. Output: a Big Idea one-pager.' },
          { text: 'Approves the Big Idea and saves it to the knowledge base', bucket: 'you', explain: 'The human checkpoint sits in the middle of the chain.' },
          { text: 'Creates key visuals using connectors like Higgsfield', bucket: 'prod', explain: 'That’s the Designer / Art Director.' },
          { text: 'Builds the messaging hierarchy and adapts it per channel', bucket: 'prod', explain: 'That’s the Copywriter, with channel-by-channel copy.' },
          { text: 'Checks the work against brand voice and signs off', bucket: 'prod', explain: 'That’s the Reviewer, last agent in the chain.' },
          { text: 'Decides the objective, budget and final big idea', bucket: 'you', explain: 'AI drafts, humans decide.' },
        ],
      },
      {
        id: 'handoff-chain',
        type: 'sequence',
        title: 'The Handoff Chain',
        blurb: 'Rebuild the order in which work moves through the AI team.',
        items: [
          'Brief Writer drafts the brief',
          'Brief Validator checks it in a new chat',
          'Strategist digests the brief and shapes the Big Idea',
          'You approve it and save it to the knowledge base',
          'Designer + Copywriter create KVs and channel messaging',
          'Reviewer checks brand voice and signs off',
        ],
      },
      {
        id: 'people-over-tools',
        type: 'quiz',
        title: 'People > Tools',
        blurb: 'The numbers and ideas behind building an AI-ready team.',
        questions: [
          { q: '96% of CMOs say they are transforming end to end with AI. Roughly how many run campaigns with connected agents?', options: ['About 8%', 'About 42%', 'About 67%', 'Nearly all of them'], answer: 0, explain: 'Big claims, small change: 42% still use GenAI mainly as a task helper, and only ~8% use connected agents.' },
          { q: 'What explains most (67%) of the impact people get from AI?', options: ['Which tool they pick', 'Their individual prompting skill', 'Culture, managers and talent practices', 'The size of the AI budget'], answer: 2, explain: 'Individual skills account for only 32%. The environment people work in matters more.' },
          { q: 'Why does the Brief Validator work in a brand-new chat?', options: ['It’s cheaper', 'To get fresh eyes, unbiased by the chat that wrote the brief', 'Old chats get deleted', 'Agents can’t share chats'], answer: 1, explain: 'A fresh context means the validator judges the brief on its own merits.' },
          { q: 'What is step 1 of the 6-step roadmap?', options: ['Buy an AI platform', 'Hire an AI engineer', 'Map the work: every activity and the systems behind it', 'Measure the KPIs'], answer: 2, explain: 'Map the work → group into agent jobs → redesign → start small → upskill & govern → measure.' },
          { q: 'Which skill tops the list of what matters most in an AI marketing team?', options: ['Checking AI output', 'Typing speed', 'Video editing', 'Coding in Python'], answer: 0, explain: 'Checking AI output (50%) and critical thinking (46%) come first, ahead of AI literacy and data fluency.' },
          { q: 'In the demo, what started the Marketing Brief Builder automatically?', options: ['A Slack message from the boss', 'A scheduled email trigger', 'A TikTok trend', 'Nothing, it was all manual'], answer: 1, explain: 'A scheduled task picks up the brief email daily and runs the skill.' },
          { q: 'How should you treat AI agents, according to the “agent boss” idea?', options: ['Like a search engine', 'Like staff: identity, permissions and a review cycle', 'Like a free intern with no rules', 'Like a one-off experiment'], answer: 1, explain: 'Every marketer builds, delegates to and manages agents, so agents need clear roles and oversight.' },
        ],
      },
    ],
  },
  /* ───────────────────────── #3 LinkedIn ───────────────────────── */
  {
    id: 'linkedin-connect-influence',
    tabLabel: 'LinkedIn',
    date: 'Fri 13 Nov 2026',
    courseSession: 'Session 5',
    title: 'Connect & Influence Through LinkedIn',
    subtitle: 'Audience strategy, brand strategy in the age of AI search, and ad formats',
    speaker: {
      name: 'Cindy Leong',
      initials: 'CL',
      photo: 'images/speakers/cindy-leong.jpg',
      link: 'https://www.linkedin.com/in/cindy-leong',
      role: 'Head of Scaled Agency Growth, APAC · LinkedIn Marketing Solutions',
      shortBio:
        'Leads scaled agency growth across APAC for LinkedIn Marketing Solutions. Showed how B2B buyers really decide, and how brands get found and cited by AI search through LinkedIn.',
      bio:
        'Cindy Leong is Head of Scaled Agency Growth, APAC at LinkedIn Marketing Solutions, where she works with agencies across the region on how brands build audiences and campaigns on LinkedIn. Her session walked through the LinkedIn ecosystem, how to design an audience strategy for complex B2B buying groups, how to build a brand that AI search engines trust, and the ad formats that bring it all to life.',
      tags: ['B2B marketing', 'Audience targeting', 'Buying groups', 'AI search visibility', 'Thought Leader Ads'],
    },
    recap: [
      'LinkedIn has grown from “the job site” to “the feed” to a full ecosystem of 1.3B+ members, with 427M+ in APAC and 5.5M in Singapore. Its first-party data (company, job, skills and seniority) makes targeting unusually precise.',
      'Cindy’s core message: B2B buying is slow, group-driven and decided early. Journeys average 10.1 months, 92% of buyers purchase from their “Day One” list, and indecision, not competitors, kills most deals. Then came the twist: buyers now research through AI, and LinkedIn is the #2 most cited domain in AI search. Brands that publish expert, structured, fresh content on LinkedIn, and amplify it with paid formats like Thought Leader Ads, get found, cited and chosen.',
    ],
    takeaways: [
      { title: 'From job site to ecosystem', text: 'LinkedIn moved from jobs (pre-2017) to the feed (pre-2022) to an ecosystem of creators, video, live and thought leadership, built on verified identities and first-party professional data.' },
      { title: 'Indecision is enemy #1', text: 'Fear of messing up beats fear of missing out. 40–60% of B2B deals are lost to indecision rather than competition, and 40% stall because the buying group can’t agree.' },
      { title: 'Sell buyability, reach the whole group', text: '3 of the top 5 decision drivers are about group dynamics, like “I could defend this decision”. Vendors known by the whole buying group are 20x more likely to be bought than those known only by experts.' },
      { title: 'Buyers are digital natives', text: '72% of B2B buyers are Millennials or Gen Z, and 93% of them dislike traditional buying cycles. They expect ungated content, video and AI transparency.' },
      { title: 'If AI can’t find you, it can’t recommend you', text: '83% of AI-assisted searches end without a click. Long-form LinkedIn articles earn 6.5x more AI citations than posts. Aim for 800–1,200-word articles, post 2–3x a week and use clear headings, lists and hard data.' },
      { title: 'Paid powers the loop', text: 'Paid amplification doesn’t buy citations, it drives engagement that gets content indexed and recommended. Boost strong organic posts, run Thought Leader Ads for executives and amplify video and articles.' },
    ],
    highlights: [
      { value: '1.3B+', label: 'members worldwide, with 5.5M in Singapore' },
      { value: '10.1', label: 'months: the average B2B buying journey' },
      { value: '83%', label: 'of AI-assisted searches end without a single click' },
      { value: '#2', label: 'most cited domain across major AI search platforms' },
    ],
    quote: {
      text: 'LLMs shape what buyers see first. LinkedIn shapes what LLMs trust.',
      by: 'Cindy Leong, LinkedIn Marketing Solutions',
    },
    games: [
      {
        id: 'target-the-buyer',
        type: 'sort',
        title: 'Target the Buyer',
        blurb: 'LinkedIn’s first-party data powers its targeting. Which group does each option belong to?',
        cardLabel: 'Which targeting group?',
        buckets: [
          { id: 'company', label: 'Company', emoji: '🏢' },
          { id: 'job', label: 'Job', emoji: '💼' },
          { id: 'member', label: 'Member', emoji: '🙂' },
          { id: 'matched', label: 'Matched & predictive', emoji: '🎯' },
        ],
        items: [
          { text: 'Company Industry', bucket: 'company', explain: 'Company targeting: name, industry, size and location.' },
          { text: 'Company Size', bucket: 'company', explain: 'Reach firms by headcount, from startups to enterprises.' },
          { text: 'Job Seniority', bucket: 'job', explain: 'Job targeting: title, function, seniority and years of experience.' },
          { text: 'Years of Experience', bucket: 'job', explain: 'Another job-based lever, useful for reaching mid-career buyers.' },
          { text: 'Member Skills & Interests', bucket: 'member', explain: 'Member targeting: skills, interests, groups, age and gender.' },
          { text: 'Member Groups', bucket: 'member', explain: 'Reach people through the LinkedIn Groups they belong to.' },
          { text: 'Retargeting', bucket: 'matched', explain: 'Re-engage people who already interacted with your ads or page.' },
          { text: 'Predictive Audiences', bucket: 'matched', explain: 'LinkedIn models new audiences similar to your best data.' },
        ],
      },
      {
        id: 'ad-format-match',
        type: 'match',
        title: 'Ad Format Match',
        blurb: 'Match each LinkedIn ad format to what it does.',
        pairs: [
          { term: 'Thought Leader Ads', def: 'Boost posts written by your employees or executives so their personal voice reaches a wider paid audience.' },
          { term: 'Conversation Ads', def: 'A choose-your-own-path chat in LinkedIn Messaging, with several buttons the member can pick from.' },
          { term: 'Message Ads', def: 'A single direct message in the member’s inbox with one clear call to action.' },
          { term: 'Event Ads', def: 'Promote a LinkedIn Event or Live so professionals register and show up.' },
          { term: 'Carousel Ads', def: 'A swipeable series of cards that tells a story or shows several products in one ad.' },
          { term: 'Connected TV Ads', def: 'Video ads that reach LinkedIn audiences on the big screen, beyond the feed.' },
        ],
      },
      {
        id: 'b2b-and-ai-search',
        type: 'quiz',
        title: 'B2B & AI Search',
        blurb: 'Buying groups, zero-click search and how to get cited by AI.',
        questions: [
          { q: 'How long is the average B2B buying journey?', options: ['About 2 weeks', 'About 3 months', 'About 10 months', 'About 3 years'], answer: 2, explain: '10.1 months on average, with 6 people in an SMB buying group and 20+ in an enterprise.' },
          { q: 'What share of B2B buyers end up buying from their “Day One” list?', options: ['12%', '45%', '68%', '92%'], answer: 3, explain: '92%. If you’re not known before the search starts, you’re rarely bought.' },
          { q: 'What loses the most B2B deals?', options: ['Cheaper competitors', 'Indecision inside the buying group', 'Bad ad creative', 'Slow websites'], answer: 1, explain: '40–60% of deals are lost to indecision, rather than competition. Fear of messing up beats fear of missing out.' },
          { q: 'What does “sell buyability, not capability” mean?', options: ['List more product features', 'Cut your price', 'Help the group feel safe and able to defend the decision', 'Only talk to the CEO'], answer: 2, explain: '3 of the top 5 decision drivers are about group dynamics, not price or features.' },
          { q: 'A vendor known by the whole buying group vs. only by experts is how much more likely to be bought?', options: ['2x', '5x', '20x', 'No difference'], answer: 2, explain: '20x more likely. Being known by experts alone is not enough.' },
          { q: 'What share of AI-assisted searches end without a single click?', options: ['13%', '38%', '61%', '83%'], answer: 3, explain: '83%. AI gives answers, so being cited inside the answer is the new visibility.' },
          { q: 'Which LinkedIn content earns 6.5x more AI citations than standard posts?', options: ['Long-form articles', 'Memes', 'Job posts', 'Profile photos'], answer: 0, explain: 'Long-form articles. Target 800–1,200 words for articles and 200–300 for posts.' },
          { q: 'Do you need 10K+ followers to be cited by AI?', options: ['Yes, only big creators get cited', 'No, 35% of citations came from members with under 10K followers', 'Only Company Pages get cited', 'Only paid ads get cited'], answer: 1, explain: 'Relevance, clarity and expertise matter more than reach alone.' },
        ],
      },
    ],
  },
  /* ───────────────────────── #4 Cape.io ───────────────────────── */
  {
    id: 'cape-2026-2027',
    tabLabel: 'Cape.io',
    date: 'Fri 27 Nov 2026',
    courseSession: 'Session 7',
    title: 'What We’re Seeing in 2026, and What’s Coming in 2027',
    subtitle: 'Career moves in Asia, and scaling creative with automation',
    speaker: {
      name: 'Vitaliy Nechaev',
      initials: 'VN',
      photo: 'images/speakers/vitaliy-nechaev.jpg',
      link: 'https://www.linkedin.com/in/vitaliyvostokvr',
      role: 'Head of ASEAN · Cape.io',
      shortBio:
        'Leads Cape.io across ASEAN. Mixed honest career advice for young marketers in Asia with a look at how automation lets one great idea scale across every channel.',
      bio:
        'Vitaliy Nechaev is Head of ASEAN at Cape.io, a unified marketing platform for planning, creating, personalising and publishing ad creative at scale. He told his career story through a “time machine”, from Microsoft and Xerox to VR and 360° work for clients such as Mediacorp and ZEISS, and turned it into practical lessons on moving fast, choosing your market and building a network. He closed with an invitation: send him a one-slide ASEAN go-to-market vision for a Cape.io internship in 2027.',
      tags: ['Careers in Asia', 'Networking', 'Creative automation', 'Feed-based creative', 'Go-to-market'],
    },
    recap: [
      'The first half was a “time machine” of Vitaliy’s own career. Market rules reset roughly every 10 years, moving between roles is how salaries grow (“5 years = 5 jobs = 5x salary”), and when you’re young, Asia is where the momentum is. He was candid about the numbers too: staying in Singapore means clearing salary benchmarks, and a new business can take a year from first contact to cash in the bank.',
      'The second half showed Cape.io, one platform to plan a campaign, build interactive templates, hyper-personalise offers, publish to Meta, TikTok, Google and X, then A/B test and improve. Feed-powered creative pulls in live product, pricing and location data, so ads stay current at scale. His point: great ideas need scale to succeed, and automation frees teams to focus on the idea.',
    ],
    takeaways: [
      { title: 'The rules reset every 10 years', text: 'Markets, channels and tools change roughly once a decade. Expect it, keep learning, and move with the new rules instead of defending the old ones.' },
      { title: 'Move to grow', text: '“5 years = 5 jobs = 5x salary.” Early in your career, new roles, companies and markets compound your skills and your pay.' },
      { title: 'Know the Singapore numbers', text: 'For a 25-year-old in professional services, the Employment Pass salary benchmarks shown ranged from S$7,010 to S$11,014 a month. Plan your path with real figures.' },
      { title: 'Business runs on long cycles', text: 'First contact in June 2027 → a US$100K purchase order in January 2028 → invoice in March → cash in June 2028. Budget for a year from hello to payment.' },
      { title: 'Go where competition is thin', text: 'Pick markets and niches where the crowd isn’t yet. And invest in people: your network is the only asset that follows you from job to job.' },
      { title: 'Great ideas need scale', text: 'Automating ad production cut manual work by 70% and lifted ad performance by 30%, because teams spent more time on strategy, design and messaging.' },
    ],
    highlights: [
      { value: '5x', label: 'salary growth from 5 jobs in 5 years' },
      { value: '12', label: 'months from first contact to cash in a new business' },
      { value: '-70%', label: 'manual work in ad production through automation' },
      { value: '+30%', label: 'ad performance from stronger creative focus' },
    ],
    quote: {
      text: 'Your network is the only asset that follows you from job to job.',
      by: 'Vitaliy Nechaev, Cape.io',
    },
    games: [
      {
        id: 'campaign-flow',
        type: 'sequence',
        title: 'Campaign Flow',
        blurb: 'Put the steps of a campaign in Cape.io’s unified platform in order.',
        items: [
          'Plan your campaign and key visual',
          'Create interactive templates in the Creative Command Centre',
          'Hyper-personalise the offer: geo, pricing, available seats',
          'Publish to Meta, TikTok, Google and X from one place',
          'Monitor impressions, clicks and CTR, then A/B test and improve',
        ],
      },
      {
        id: 'creative-versioning',
        type: 'sort',
        title: 'Creative Versioning',
        blurb: 'Feed-based creation lets one ad become many. Which kind of version is each change?',
        cardLabel: 'Which kind of version?',
        buckets: [
          { id: 'offer', label: 'Tailor the offer', emoji: '🏷️' },
          { id: 'product', label: 'Refresh product details', emoji: '📦' },
          { id: 'theme', label: 'Adapt brand theme', emoji: '🎨' },
          { id: 'local', label: 'Localise for a market', emoji: '🌏' },
        ],
        items: [
          { text: 'Change the campaign deadline to drive urgency', bucket: 'offer', explain: 'Deadlines, sublines and campaign dates tailor the offer.' },
          { text: 'Update the legal disclaimer', bucket: 'offer', explain: 'Disclaimers are part of tailoring the offer.' },
          { text: 'Swap in live pricing', bucket: 'product', explain: 'Product names, live prices and imagery keep inventory accurate.' },
          { text: 'Show the right product image for what’s in stock', bucket: 'product', explain: 'Refreshing product details means every ad shows the right inventory.' },
          { text: 'Switch the background colour for a seasonal campaign', bucket: 'theme', explain: 'Colours, logos and visual themes adapt to seasons or sub-brands.' },
          { text: 'Use a sub-brand’s logo', bucket: 'theme', explain: 'Logos and themes match each sub-brand.' },
          { text: 'Translate the headline into Bahasa Indonesia', bucket: 'local', explain: 'Languages and local promotions make global campaigns feel local.' },
          { text: 'Add the nearest franchise store’s details', bucket: 'local', explain: 'Store and franchise details localise the ad.' },
        ],
      },
      {
        id: 'career-time-machine',
        type: 'quiz',
        title: 'Career Time Machine',
        blurb: 'Career lessons from Asia, plus how Cape.io scales creative.',
        questions: [
          { q: 'How often did Vitaliy say the market rules change?', options: ['Every year', 'Every 10 years', 'Every 50 years', 'Never'], answer: 1, explain: 'New market rules roughly every 10 years, so keep adapting.' },
          { q: 'Finish the formula: “5 years = 5 jobs = …”', options: ['5 promotions', '5 burnouts', '5x salary', '5 countries'], answer: 2, explain: 'Moving between roles early compounds your pay and skills.' },
          { q: 'For a 25-year-old in professional services, what monthly salary range did the Singapore benchmark slide show?', options: ['S$3,000–4,500', 'S$7,010–11,014', 'S$15,000–20,000', 'There is no benchmark'], answer: 1, explain: 'S$7,010 to S$11,014 a month, depending on how many points you aim for.' },
          { q: 'First contact with a client in June 2027. When did the cash arrive?', options: ['July 2027', 'October 2027', 'January 2028', 'June 2028'], answer: 3, explain: 'PO in January, invoice in March, +US$100K in June 2028: about a year.' },
          { q: 'Where should you go, according to Vitaliy?', options: ['Where the crowd already is', 'Where competition is thin', 'Wherever pays most today', 'Only to your home market'], answer: 1, explain: 'Thin competition means more room to stand out and grow.' },
          { q: 'What is “the only asset that follows you from job to job”?', options: ['Your job title', 'Your laptop', 'Your network', 'Your degree'], answer: 2, explain: 'Coffee meetings, dinners and flights add up. Never eat alone.' },
          { q: 'By how much did automation reduce manual work in ad production?', options: ['10%', '30%', '50%', '70%'], answer: 3, explain: '-70% manual work, alongside +30% ad performance from stronger creative focus.' },
          { q: 'What does “feed-powered creative” do?', options: ['Posts to your news feed', 'Connects live product, pricing and location data so ads update automatically', 'Buys followers', 'Writes captions only'], answer: 1, explain: 'Creative stays current as data changes, across products, markets and formats.' },
        ],
      },
    ],
  },
  /* ───────────────────────── #5 TikTok ───────────────────────── */
  {
    id: 'tiktok-global-accounts',
    tabLabel: 'TikTok',
    date: 'Dec 2026',
    courseSession: 'Guest session',
    title: 'The Loop That Never Closes',
    subtitle: 'Attention, emotion and the infinite loop on TikTok',
    source: {
      note: 'Notes for this session were compiled from a classmate’s public write-up, paraphrased from their class notes, and are still being checked against the slides.',
      label: 'Akshith Vinukonda, advisorgeo.com',
      url: 'https://www.advisorgeo.com/guest-speakers/tiktok-yinren-peh-infinite-loop.html',
    },
    speaker: {
      name: 'Yinren Peh',
      initials: 'YP',
      photo: 'images/speakers/yinren-peh.jpg',
      link: 'https://www.linkedin.com/in/yinren-peh',
      role: 'Head of Global Accounts, APAC & METAP · TikTok Global Business Solutions',
      shortBio:
        'Sales, marketing and media leader with 15 years across global, regional and local roles, now leading TikTok’s relationships with some of the world’s biggest advertisers across Asia Pacific and METAP.',
      bio:
        'Yinren Peh leads Global Accounts for Asia Pacific and METAP at TikTok Global Business Solutions, where the team builds strategic partnerships with the world’s biggest advertisers and brands. He is a sales, marketing and media leader with 15 years of experience in global, regional and local roles, with a track record of building teams and strategies for outsized revenue growth. He is passionate about brand, business and capability innovation at speed and scale, and about the art and science of data-driven leadership. He is a graduate of Nanyang Technological University.',
      tags: ['TikTok', 'Global accounts', 'Brand partnerships', 'APAC & METAP', 'Data-driven leadership'],
    },
    recap: [
      'Yinren started with attention: it keeps shrinking, and on TikTok the thumb decides before the brain does. Relatable, creator-led content beats polished ads, and brands that pour budget into short-term, bottom-of-funnel sales neglect the emotional connection that makes every later sale cheaper.',
      'His big idea was to stop thinking in funnels and start thinking in loops. Discovery leads to consideration, purchase and review, and then participation, which becomes someone else’s discovery. TikTok’s research calls this the “infinite loop”. Brands feed it with many fast ideas, let creators speak for them and join the conversation, turning a creative flywheel of Create, Creators, Community and Learn. Loop after loop, “magic moments” happen when a brand and its community connect and a product moves into real life.',
    ],
    takeaways: [
      { title: 'Win the thumb first', text: 'Attention is shrinking and the scroll decides in a split second. Content has to earn the next second before it can say anything at all.' },
      { title: 'Relatable beats polished', text: 'Creator-led, authentic content outperforms glossy ads. Let creators speak for the brand instead of talking at people.' },
      { title: 'Don’t starve the emotion', text: 'Brands overspend on short-term, bottom-of-funnel sales. Emotional connection is what makes later sales cheaper, so it needs budget too.' },
      { title: 'Daily beats monthly', text: 'Daily active users (DAU) matter more than monthly active users (MAU): a habit people come back to every day is where the loop keeps spinning.' },
      { title: 'The funnel is really a loop', text: 'Discovery → consideration → purchase → review → participation, and that participation becomes someone else’s discovery. TikTok calls it the infinite loop (think #TikTokMadeMeBuyIt and #BookTok).' },
      { title: 'Turn the creative flywheel', text: 'Create, Creators, Community, Learn. Feed the loop with many fast ideas, learn from what lands, and repeat until “magic moments” happen.' },
    ],
    highlights: [
      { value: '5', label: 'stages in the infinite loop, from discovery to participation' },
      { value: '4', label: 'steps in the creative flywheel: Create, Creators, Community, Learn' },
      { value: 'DAU', label: 'over MAU: daily habits matter more than monthly reach' },
    ],
    quote: {
      text: 'The funnel is really a loop: today’s participation is tomorrow’s discovery.',
      by: 'Key idea from Yinren Peh’s talk',
      paraphrase: true,
    },
    games: [
      {
        id: 'feed-the-loop',
        type: 'sequence',
        title: 'Feed the Loop',
        blurb: 'Put the stages of TikTok’s infinite loop in order.',
        items: [
          'Discovery: someone stumbles on the product in their feed',
          'Consideration: they watch more, read comments, compare',
          'Purchase: they buy, often right inside the app',
          'Review: they share what they think',
          'Participation: their post becomes someone else’s discovery',
        ],
      },
      {
        id: 'creative-flywheel',
        type: 'sequence',
        title: 'Creative Flywheel',
        blurb: 'Spin the flywheel in the right order.',
        items: [
          'Create: put out many fast ideas',
          'Creators: let creators tell the story in their own voice',
          'Community: join the conversation people start',
          'Learn: keep what lands, drop what doesn’t, go again',
        ],
      },
      {
        id: 'loop-or-funnel',
        type: 'quiz',
        title: 'Loop or Funnel?',
        blurb: 'Check the big ideas from the TikTok session.',
        questions: [
          { q: 'Which metric did Yinren say matters more?', options: ['Monthly active users (MAU)', 'Daily active users (DAU)', 'Total downloads', 'Follower count'], answer: 1, explain: 'DAU over MAU: a daily habit keeps the loop spinning.' },
          { q: 'What tends to outperform polished brand ads on TikTok?', options: ['Longer TV spots', 'Relatable, creator-led content', 'Bigger logos', 'More discount codes'], answer: 1, explain: 'Authentic creator content wins the thumb.' },
          { q: 'What do brands lose when they overspend on bottom-of-funnel sales?', options: ['Nothing, sales are all that matter', 'The emotional connection that makes later sales cheaper', 'Their TikTok account', 'Access to TikTok Shop'], answer: 1, explain: 'Short-term pushes starve the emotion that pays off later.' },
          { q: 'In the infinite loop, what becomes someone else’s discovery?', options: ['The purchase', 'The ad budget', 'Participation: people posting about it', 'The product page'], answer: 2, explain: 'Reviews and posts feed the next person’s feed.' },
          { q: 'What are “magic moments”?', options: ['Paid placements', 'When a brand and its community connect and a product moves into real life', 'TikTok’s ad auction', 'Viral dances only'], answer: 1, explain: 'They come from running the loop again and again.' },
          { q: 'Which is the creative flywheel?', options: ['Plan, Buy, Report', 'Create, Creators, Community, Learn', 'Awareness, Interest, Desire, Action', 'Post, Boost, Repeat'], answer: 1, explain: 'Create → Creators → Community → Learn, then round again.' },
        ],
      },
    ],
  },

  /* ───────────────────────── #6 M+C Saatchi Performance ───────────────────────── */
  {
    id: 'mc-saatchi-sea-of-sameness',
    tabLabel: 'M+C Saatchi',
    date: 'Dec 2026',
    courseSession: 'Guest session',
    title: 'Everyone Has the Same Machine',
    subtitle: 'Standing out when AI makes everyone sound alike',
    source: {
      note: 'Notes for this session were compiled from a classmate’s public write-up, paraphrased from their class notes, and are still being checked against the slides.',
      label: 'Akshith Vinukonda, advisorgeo.com',
      url: 'https://www.advisorgeo.com/guest-speakers/mc-saatchi-performance-ai-sea-of-sameness.html',
    },
    speaker: {
      name: 'M+C Saatchi Performance',
      members: ['Melissa Yik', 'Shiva Grover'],
      role: 'Country Director, Singapore & Strategy · M+C Saatchi Performance',
      shortBio:
        'Melissa Yik (Country Director, Singapore) and Shiva Grover (Strategy) from the M&C Saatchi group’s global digital media agency, running paid social, search, app and influencer growth.',
      bio:
        'Melissa Yik is Country Director, Singapore, and Shiva Grover works in Strategy at M+C Saatchi Performance, the global digital media agency of the M&C Saatchi group, which runs paid social, search, app and influencer growth for brands. Their talk looked at what happens to marketing when every brand has the same AI tools, and how to stay distinct.',
      tags: ['AI & creativity', 'Paid social', 'Meta Advantage+', 'Influencers', 'Creative strategy'],
    },
    recap: [
      'Melissa and Shiva started with a warning: give everyone the same AI and the same prompt, and you get the same answer. Brands drift together into what they called “the sea of sameness”, and standing out becomes rare.',
      'At the same time, platform AI such as Meta Advantage+ and Advantage+ audience now does much of the targeting. So the creative itself becomes the lever: distinct ideas find distinct audiences, a running ad finds runners and a parenting ad finds parents. AI should be a multiplier, not a photocopier, and that depends on human inputs like customer insight, first-party data and brand codes. In influencer work, AI can help find, brief and scale creators, while the creators bring the human spark and the trust.',
    ],
    takeaways: [
      { title: 'Beware the sea of sameness', text: 'Same tools plus same prompts equals same output. When every brand uses AI the same way, they all start to look and sound alike.' },
      { title: 'Creativity is the new targeting', text: 'Platform AI (Meta Advantage+ and Advantage+ audience) handles more of the targeting, so the creative now decides who an ad reaches.' },
      { title: 'Diversify the creative', text: 'Distinct creative ideas reach different audiences. One ad can’t speak to everyone; several genuinely different ones can.' },
      { title: 'Multiplier, not photocopier', text: 'AI multiplies what you give it. Without human inputs it just copies the average. Garbage in, sameness out.' },
      { title: 'Feed it human inputs', text: 'Customer insight, first-party data and brand codes are what make AI output distinctly yours.' },
      { title: 'AI scales creators, creators bring trust', text: 'Use AI to find, brief and scale influencers, and let creators supply the human spark that audiences believe.' },
    ],
    highlights: [],
    quote: {
      text: 'Creativity is the new targeting.',
      by: 'Key idea from M+C Saatchi Performance’s talk',
      paraphrase: true,
    },
    games: [
      {
        id: 'multiplier-or-photocopier',
        type: 'sort',
        title: 'Multiplier or Photocopier?',
        blurb: 'Does each move make AI multiply your brand, or copy everyone else?',
        cardLabel: 'What does this make AI?',
        buckets: [
          { id: 'multi', label: 'Multiplier', emoji: '✨' },
          { id: 'copy', label: 'Photocopier', emoji: '📠' },
        ],
        items: [
          { text: 'Typing the same generic prompt as every competitor', bucket: 'copy', explain: 'Same prompt, same answer: straight into the sea of sameness.' },
          { text: 'Feeding in real customer insight', bucket: 'multi', explain: 'Human insight is what AI can’t invent for you.' },
          { text: 'Using your own first-party data', bucket: 'multi', explain: 'Your data is yours alone, so the output is too.' },
          { text: 'Building on distinctive brand codes', bucket: 'multi', explain: 'Brand codes keep AI output recognisably yours.' },
          { text: 'Accepting the first AI tagline as-is', bucket: 'copy', explain: 'The default answer is the average answer.' },
          { text: 'Copying the ads competitors are running', bucket: 'copy', explain: 'That’s photocopying with extra steps.' },
          { text: 'Making several genuinely different creative ideas', bucket: 'multi', explain: 'Creative diversification reaches different audiences.' },
        ],
      },
      {
        id: 'sameness-lingo',
        type: 'match',
        title: 'Sameness Lingo',
        blurb: 'Match each idea from the talk to what it means.',
        pairs: [
          { term: 'Sea of sameness', def: 'What happens when every brand uses the same AI with the same prompts and ends up looking alike.' },
          { term: 'Creativity is the new targeting', def: 'Platform AI handles the targeting, so the creative itself decides who an ad reaches.' },
          { term: 'Creative diversification', def: 'Running distinct creative ideas so each one finds a different audience.' },
          { term: 'Multiplier, not photocopier', def: 'Using AI to amplify human inputs instead of copying the average.' },
          { term: 'Advantage+', def: 'Meta’s AI that now does much of the audience targeting automatically.' },
          { term: 'Human spark', def: 'What creators bring that AI can’t: personality and trust.' },
        ],
      },
      {
        id: 'stand-out-quiz',
        type: 'quiz',
        title: 'Stand Out',
        blurb: 'Quick check on AI, creative and influencers.',
        questions: [
          { q: 'Why do brands drift into the “sea of sameness”?', options: ['They spend too little', 'Everyone uses the same AI with the same prompts', 'TikTok bans originality', 'Agencies all merged'], answer: 1, explain: 'Same inputs, same outputs.' },
          { q: 'With Meta Advantage+ doing the targeting, what becomes the main lever?', options: ['Bid price', 'The creative', 'Posting time', 'Hashtags'], answer: 1, explain: 'Creativity is the new targeting.' },
          { q: 'A running ad finds runners and a parenting ad finds parents. This shows…', options: ['Creative diversification', 'Retargeting', 'Keyword bidding', 'Brand safety'], answer: 0, explain: 'Distinct creative reaches distinct audiences.' },
          { q: 'Which input helps AI act as a multiplier?', options: ['A competitor’s ad', 'The default prompt', 'Customer insight and first-party data', 'A longer budget sheet'], answer: 2, explain: 'Human inputs plus brand codes make output distinct.' },
          { q: 'In influencer work, what’s AI best used for?', options: ['Replacing creators', 'Finding, briefing and scaling creators', 'Writing fake reviews', 'Nothing'], answer: 1, explain: 'AI scales the work; creators bring the spark and trust.' },
        ],
      },
    ],
  },

  /* ───────────────────────── #7 Accor ───────────────────────── */
  {
    id: 'accor-brand-love',
    tabLabel: 'Accor',
    date: 'Dec 2026',
    courseSession: 'Guest session',
    title: 'You Can Sell the Building, Not the Feeling',
    subtitle: 'Asset-light growth, full-funnel marketing and brand love at Accor',
    source: {
      note: 'Notes for this session were compiled from a classmate’s public write-up, paraphrased from their class notes, and are still being checked against the slides.',
      label: 'Akshith Vinukonda, advisorgeo.com',
      url: 'https://www.advisorgeo.com/guest-speakers/accor-sophia-brissot-brand-love-full-funnel.html',
    },
    speaker: {
      name: 'Sophia Brissot',
      initials: 'SB',
      role: 'CFO Asia & SVP Transformation, MEA & Asia-Pacific · Accor',
      shortBio:
        'CFO Asia and SVP Transformation for Middle East, Africa and Asia-Pacific at Accor. Joined the group in 2019 to lead financing, treasury and credit management.',
      bio:
        'Sophia Brissot is CFO Asia and SVP Transformation for the Middle East, Africa and Asia-Pacific at Accor, the hospitality group behind brands from ibis to Pullman and Raffles. She joined Accor in 2019 to lead financing, treasury and credit management. Her talk connected the finance side of a hotel group with marketing: why Accor went asset-light, and why brand love matters more than ever when travellers plan through AI.',
      tags: ['Hospitality', 'Asset-light model', 'Full-funnel marketing', 'AI & travel', 'Brand love'],
    },
    recap: [
      'Sophia explained how Accor moved from owning hotels to an asset-light model. In 2018 it sold the majority of AccorInvest, which held its owned hotels, and kept what customers actually choose: the brands, the distribution and the service standards. Today Accor earns mostly fees from owners who pay it to manage or franchise their hotels; Raffles Singapore, for example, is owned by Katara Hospitality and managed by Accor.',
      'If you don’t own the building, the brand is the business. With about 2 in 5 travellers now using AI to plan or book holidays (most heavily those aged 25 to 34), marketing has to work across the whole funnel with the right message for each stage. And brand love is built through many small moments during a stay, with the ALL loyalty programme as the place where those moments add up.',
    ],
    takeaways: [
      { title: 'Asset-light: own the brand, not the bricks', text: 'Accor sold the majority of AccorInvest in 2018 and kept the brands, distribution and service standards. Owners hold the buildings; Accor runs the experience.' },
      { title: 'Fees, not rooms', text: 'Accor now earns mostly management and franchise fees from hotel owners, so its value sits in how strong its brands are.' },
      { title: 'Travellers ask AI first', text: 'About 2 in 5 travellers use AI to plan or book holidays, led by 25 to 34-year-olds. Brands have to show up in those answers.' },
      { title: 'Market across the full funnel', text: 'Dream, Compare, Book, Stay & return: each stage needs a different message. Right person, right message, right moment.' },
      { title: 'Brand love is built in small moments', text: 'It’s the many small touches during a stay, not one big campaign, that make guests love a brand.' },
      { title: 'Loyalty is where love adds up', text: 'The ALL loyalty programme collects those moments and turns them into return stays.' },
    ],
    highlights: [
      { value: '2 in 5', label: 'travellers use AI to plan or book holidays' },
      { value: '25–34', label: 'year-olds are the heaviest AI travel planners' },
      { value: '2018', label: 'the year Accor sold most of AccorInvest and went asset-light' },
      { value: '4', label: 'funnel stages: Dream, Compare, Book, Stay & return' },
    ],
    quote: {
      text: 'Right person, right message, right moment.',
      by: 'Key idea from Sophia Brissot’s talk',
      paraphrase: true,
    },
    games: [
      {
        id: 'dream-to-return',
        type: 'sequence',
        title: 'Dream to Return',
        blurb: 'Put the stages of the travel funnel in order.',
        items: [
          'Dream: the traveller gets inspired (awareness)',
          'Compare: they weigh up options, often with AI (consideration)',
          'Book: they choose and pay (conversion)',
          'Stay & return: small moments win their love and their next booking (loyalty)',
        ],
      },
      {
        id: 'owner-or-accor',
        type: 'sort',
        title: 'Owner or Accor?',
        blurb: 'In the asset-light model, who does what?',
        cardLabel: 'Whose job is this?',
        buckets: [
          { id: 'owner', label: 'Hotel owner', emoji: '🏢' },
          { id: 'accor', label: 'Accor', emoji: '🛎️' },
        ],
        items: [
          { text: 'Owns the building', bucket: 'owner', explain: 'Raffles Singapore, for example, is owned by Katara Hospitality.' },
          { text: 'Keeps the brand and service standards', bucket: 'accor', explain: 'The brand is what Accor kept when it went asset-light.' },
          { text: 'Pays fees to have the hotel managed or franchised', bucket: 'owner', explain: 'Owners pay Accor to run or brand their hotels.' },
          { text: 'Earns management and franchise fees', bucket: 'accor', explain: 'Fees are now Accor’s main income.' },
          { text: 'Runs distribution and the booking channels', bucket: 'accor', explain: 'Distribution stayed with Accor.' },
          { text: 'Runs the ALL loyalty programme', bucket: 'accor', explain: 'ALL is where brand-love moments add up.' },
        ],
      },
      {
        id: 'brand-love-quiz',
        type: 'quiz',
        title: 'Brand Love Check',
        blurb: 'Asset-light, AI travel and the full funnel.',
        questions: [
          { q: 'What does “asset-light” mean for Accor?', options: ['Owning more hotels', 'Keeping the brands and service, not the buildings', 'Selling all its brands', 'Only running hostels'], answer: 1, explain: 'Owners hold the buildings; Accor keeps brands, distribution and standards.' },
          { q: 'Roughly how many travellers use AI to plan or book holidays?', options: ['1 in 20', '2 in 5', '9 in 10', 'Almost none'], answer: 1, explain: 'About 2 in 5, with 25 to 34-year-olds leading.' },
          { q: 'Where does Accor now earn most of its money?', options: ['Room sales in hotels it owns', 'Fees from owners who pay it to manage or franchise', 'Selling buildings', 'Advertising'], answer: 1, explain: 'Management and franchise fees.' },
          { q: 'How is brand love built, according to Sophia?', options: ['One big TV campaign', 'Many small moments during a stay', 'Lower prices only', 'Bigger lobbies'], answer: 1, explain: 'Small moments, collected through ALL.' },
          { q: 'Which is the right order for the funnel?', options: ['Book, Dream, Stay, Compare', 'Dream, Compare, Book, Stay & return', 'Compare, Book, Dream, Stay', 'Stay, Book, Compare, Dream'], answer: 1, explain: 'Each stage needs its own message.' },
        ],
      },
    ],
  },
];

/** Guests named in the syllabus whose sessions are still to come. */
export const upcoming = [
  { name: 'Media Publishers', topic: 'Industry insights on publishing & platforms', when: 'Date TBC' },
  { name: 'CPXI · Mujo AI', topic: 'Expert talk on AI for content & campaigns', when: 'Date TBC' },
];

export const getSession = (id) => sessions.find((s) => s.id === id);
