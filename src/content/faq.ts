export type FaqItem = {
  question: string;
  answer: string;
};

/** Frequently asked questions about taking the module. */
export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'How do I start the module?',
    answer: 'Begin with the pre-assessment and follow the lesson sequence.',
  },
  {
    question: 'Do I need to finish the pre-assessment first?',
    answer: 'Yes, complete it before proceeding to the lesson.',
  },
  {
    question: 'How do I participate in the discussion board?',
    answer:
      'Read the discussion prompt, submit your initial response, and reply to your assigned classmate.',
  },
  {
    question: 'How long is the discussion open?',
    answer: 'Follow the schedule set by your teacher.',
  },
  {
    question: 'How do I submit my reflection?',
    answer: 'Submit it after completing the required peer discussion.',
  },
  {
    question: 'What if I have internet connectivity problems?',
    answer:
      'Save your responses separately when possible and coordinate with your teacher.',
  },
  {
    question: 'How will my activities be graded?',
    answer: 'Refer to the rubrics provided in the module.',
  },
];
