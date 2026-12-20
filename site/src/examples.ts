export const opening = 'I need cover on May 7 only. Adding a shift to the weekly schedule fills every Friday. What could go wrong? Review only.'

export const steps = [
  {
    id: 'review', title: 'Review', ask: opening,
    playbook: 'UX review', why: 'Start chooses a UX review because the manager’s goal and the effect of saving disagree.',
    result: 'One shift becomes three. The only way to cover a single Friday edits the weekly template, so May 14 and May 21 change too.',
    check: 'Would renaming the button prevent the extra shifts?',
  },
  {
    id: 'compare', title: 'Compare', ask: 'Give me two ways to fix it. Keep the weekly schedule available. Text only.',
    playbook: 'Explore', why: 'Keep going in the same chat. Explore compares two ways to protect later Fridays.',
    result: 'When should the manager choose which dates to change?',
    options: [
      'Ask at save time whether the change applies once or every week. This keeps both actions together, but a rushed manager can miss the question.',
      'Start from a date for one shift. Keep recurring edits in the weekly planner. Managers who want a repeat shift must know where to go.',
    ],
    check: 'Which design protects later dates even if someone skips a confirmation?',
  },
  {
    id: 'try', title: 'Try it', ask: 'Let me try the second one. Include undo and keep May 14 protected. Use sample data.',
    playbook: 'Explore', why: 'The request to try it turns the second idea into a prototype. This example runs here in the guide.',
    result: 'Add a shift on May 7, then undo it. May 14 should stay a day off and May 21 should stay open.',
    check: 'After undo, does May 7 say “Open” again?',
  },
  {
    id: 'hand-off', title: 'Hand off', ask: 'We chose date-first editing. Give me one acceptance example for the team. No code.',
    playbook: 'Brief', why: 'Brief turns the agreed behavior into a test. Who can override approved leave is still an open question.',
    result: 'Given open shifts on May 7 and 21 and approved leave on May 14, when a manager saves a 9–5 shift on May 7, reopening the planner shows only May 7 changed. The weekly template is unchanged.',
    check: 'Can a teammate test that rule without making a decision about leave permissions?',
  },
] as const
