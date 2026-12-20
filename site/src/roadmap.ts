// The homepage, walkthrough and agent export share the same milestones.
export const stages = [
  {
    id: 'idea', label: 'Idea', output: 'Problem statement',
    question: 'What problem would this solve?',
    skills: [['understand', 'Understand', 'maps the steps from selection to send'], ['discovery', 'Discovery', 'asks whether a larger warning would prevent the mistake']],
    ask: 'Someone suggested a bigger warning before we send customer reminders. A manager saw “25 selected” but emailed all 342 matches. What problem should we solve first?',
    result: 'A manager needs to know exactly who will receive a reminder before committing to a send. A bigger warning is one possible fix. It could still describe the wrong audience.',
    check: 'Can you describe the person, the goal and the harm without naming a solution?',
  },
  {
    id: 'research', label: 'Research', output: 'Evidence and gaps',
    question: 'What do we know so far?',
    skills: [['user-research', 'User research', 'turns the report into an observation task'], ['ux-review', 'UX review', 'locates where the interface misleads the manager']],
    ask: 'In a test account we reproduced it. Checking the header on a 25-row page showed “25 selected”. The dialog said “Send to selected customers?” The test log listed 342 recipients. What should we check with managers?',
    result: 'The displayed count and actual recipients disagree. We still don’t know how often this happens or what managers expect across pages. In a sandbox, ask a manager to remind only the customers on the first page. Pause before sending and ask who will receive it.',
    check: 'If you cannot reproduce the mismatch, return to the original report and trace the steps before choosing a fix.',
  },
  {
    id: 'requirements', label: 'Requirements', output: 'Scope and constraints',
    question: 'Which rules must hold?',
    skills: [['opportunities', 'Opportunities', 'ranks the fixes by the harm they prevent'], ['brief', 'Brief', 'separates agreed constraints from proposals']],
    ask: 'Our policy owner confirmed that only admins can send to all matches. Other managers can send to selected customers only. Prioritize this against the warning idea and separate the rules from design choices.',
    result: 'Fix the mismatch first. A send must reach only the confirmed recipients. Keep full-filter sends available to admins. A manager selecting a page must never trigger that broader action. The button placement and wording are still open.',
    check: 'Name who confirmed each constraint. If the role policy is unknown, keep it under open questions.',
  },
  {
    id: 'design', label: 'Design', output: 'Two options',
    question: 'How could the interaction work?',
    skills: [['explore', 'Explore', 'compares two ways to choose recipients'], ['ux-review', 'UX review', 'looks for the easiest way to send to the wrong group']],
    ask: 'Compare two ways to keep the 25-person action distinct from the 342-person admin action. Show the confirmation for each. Text only.',
    result: 'A. Start with the visible page. Admins can choose “Select all 342 matches” separately. Confirm “Send to 25 selected customers?” or “Send to all 342 matches?”\nB. Give admins a separate bulk-send screen. Show the filter and “Send to 342 matching customers?” there. The list always confirms only selected customers. The extra step makes accidental expansion harder.',
    check: 'Can someone predict the audience before confirming? If the difference is hard to judge in words, ask for a prototype using fictional recipients.',
  },
  {
    id: 'validation', label: 'Validation', output: 'Decision record',
    question: 'What needs to change before handoff?',
    skills: [['experiment', 'Experiment', 'defines a test for recipient prediction'], ['iterate', 'Iterate', 'revises the chosen flow using test feedback'], ['panel', 'Panel', 'challenges it from both roles']],
    ask: 'In our mockup test a manager expected 25, but an admin couldn’t tell whether all 342 were included. Revise option A, challenge it from both roles and plan a test with a stopping rule. No code.',
    result: 'Proposed revision — Show the recipient count and scope on the action and at confirmation. Keep the admin action separate. Proposed test — Ask both roles to predict who will receive a mock send. Stop and revise on any unexpected recipient.\nOpen decision — If a 343rd customer matches after selection, should the audience change?',
    check: 'The team must decide how to handle a changing audience. A simulated review can suggest a test. It cannot tell you whether people passed it.',
  },
  {
    id: 'ticket', label: 'Ticket', output: 'Acceptance criteria',
    question: 'What can the team build and test?',
    skills: [['brief', 'Brief', 'turns decisions into acceptance criteria'], ['requirements-review', 'Requirements review', 'checks them against the policy']],
    ask: 'In a second mock test both roles predicted the correct recipients. The team approved revised option A. Selecting a page covers that page only. Show scope and count on the action and confirmation. Only admins can explicitly select all matches. Freeze the recipient list at selection. Draft one ticket with acceptance criteria and exclusions. Review it against the policy. Keep it in chat.',
    result: 'Ready for development in this example. The ticket covers both roles, failed unauthorized sends and a 343rd customer joining the filter. Copy the draft as Markdown for your tracker.',
    check: 'Can a teammate verify every rule from the ticket alone? If a requirement is still a proposal, take it back to the decision step.',
  },
] as const

export const ticket = {
  title: 'Send reminders only to confirmed recipients',
  problem: 'A manager saw “25 selected” but the reminder reached all 342 customers matching the filter. Managers need to know who will receive a reminder before sending.',
  scope: 'The header selects the current page. Only admins can separately select all matches. Show the scope and count on the send action and confirmation. Keep the recipient list fixed from selection through send.',
  criteria: [
    'With 25 rows and 342 matches, a manager or admin selecting the page sees 25 selected on both the action and confirmation. A mock send reaches exactly those 25.',
    'A non-admin manager cannot select all matches. A full-filter submission by that manager is rejected and sends nothing.',
    'An admin explicitly selecting all matches sees 342 and the filter scope before confirming. A mock send reaches exactly those 342.',
    'If another customer matches after the admin selects 342, the confirmation still shows 342. The new customer receives nothing.',
  ],
  exclusions: 'Changes to reminder content, delivery timing and the role policy are outside this ticket.',
} as const

export const ticketMarkdown = [
  '# ' + ticket.title,
  ticket.problem,
  '## Agreed behavior',
  ticket.scope,
  '## Acceptance criteria',
  ticket.criteria.map(item => '- [ ] ' + item).join('\n'),
  '## Out of scope',
  ticket.exclusions,
].join('\n\n')
