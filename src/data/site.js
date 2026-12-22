// Replace these sample values with approved organization details before publishing.
export const site = {
  name: 'Openfield',
  descriptor: 'Resource Center',
  email: 'hello@example.com',
  phone: '',
  address: '',
  isSample: true,
};

export const categories = [
  { id: 'getting-started', title: 'Getting started', icon: 'compass', tone: 'sage', description: 'The essentials for finding your way around.' },
  { id: 'programs-support', title: 'Programs & support', icon: 'heart', tone: 'peach', description: 'Explore ways to find the support you need.' },
  { id: 'learning-resources', title: 'Learning resources', icon: 'book', tone: 'sand', description: 'Practical guides for building knowledge.' },
  { id: 'help-navigation', title: 'Help & navigation', icon: 'messages', tone: 'blue', description: 'Answers to common questions and next steps.' },
];

export const articles = [
  {
    slug: 'your-first-visit',
    category: 'getting-started',
    title: 'Your first visit',
    summary: 'A simple introduction to exploring the center and finding a useful starting point.',
    readingTime: '3 min read',
    art: 'arches',
    featured: true,
    sections: [
      { heading: 'Start with your question', body: 'Think about what you want to learn or accomplish. A specific question can help you choose a topic in the information library.' },
      { heading: 'Explore the library', body: 'Browse the topic categories or use the search field to find a relevant guide. Each guide includes practical steps and links to related information.' },
      { heading: 'Know where to go next', body: 'If a guide leaves you with questions, visit the FAQ or use the contact page to prepare an inquiry.' },
    ],
  },
  {
    slug: 'finding-support',
    category: 'programs-support',
    title: 'Finding the right support',
    summary: 'Understand how to narrow down options and prepare for a support inquiry.',
    readingTime: '4 min read',
    art: 'leaves',
    featured: true,
    sections: [
      { heading: 'Describe what you need', body: 'Write down the kind of help you are looking for and any timing or accessibility considerations that matter to you.' },
      { heading: 'Compare your options', body: 'Review the available service descriptions. Check what each option covers and what questions you still need to ask.' },
      { heading: 'Prepare an inquiry', body: 'Share a short description of your request through the contact page. Avoid including sensitive personal information in an initial message.' },
    ],
  },
  {
    slug: 'building-a-learning-plan',
    category: 'learning-resources',
    title: 'Build a learning plan',
    summary: 'Turn a broad interest into a manageable set of learning goals and next steps.',
    readingTime: '3 min read',
    art: 'circles',
    featured: true,
    sections: [
      { heading: 'Choose one goal', body: 'Define a small outcome you can describe in a sentence. For example, identify the key terms used in a topic you want to explore.' },
      { heading: 'Gather reliable material', body: 'Look for resources with a clear author, a recent review date, and references you can check. Keep a short list of what you find useful.' },
      { heading: 'Review your progress', body: 'Set aside time to revisit your goal. Note what you understand and choose one question to investigate next.' },
    ],
  },
  {
    slug: 'using-the-resource-library',
    category: 'getting-started',
    title: 'Using the resource library',
    summary: 'Learn how to search, filter, and browse the information collection.',
    readingTime: '2 min read',
    art: 'arches',
    sections: [
      { heading: 'Browse by topic', body: 'Choose a category to see its guides. You can switch categories at any time using the filters above the results.' },
      { heading: 'Search with a keyword', body: 'Enter a word from your question in the search field. If no results appear, try a shorter or broader term.' },
    ],
  },
  {
    slug: 'preparing-an-inquiry',
    category: 'programs-support',
    title: 'Preparing an inquiry',
    summary: 'A checklist for writing a clear request for information.',
    readingTime: '2 min read',
    art: 'leaves',
    sections: [
      { heading: 'Keep the request focused', body: 'State your main question first, then add only the context needed to understand it.' },
      { heading: 'Review before sending', body: 'Check that your reply address is correct. Leave out passwords, identification numbers, and other sensitive details.' },
    ],
  },
  {
    slug: 'evaluating-a-resource',
    category: 'learning-resources',
    title: 'Evaluate a resource',
    summary: 'Use a few simple checks when reviewing information sources.',
    readingTime: '3 min read',
    art: 'circles',
    sections: [
      { heading: 'Check the source', body: 'Look for the author or organization responsible for the material and consider their relevant experience.' },
      { heading: 'Look for evidence', body: 'Check whether claims are supported by references. Compare important details with other reliable sources.' },
      { heading: 'Consider the date', body: 'Some topics change quickly. Look for a publication or review date and check for newer guidance when needed.' },
    ],
  },
  {
    slug: 'when-you-need-help',
    category: 'help-navigation',
    title: 'When you need help',
    summary: 'Find the most useful route for questions about the site or its content.',
    readingTime: '2 min read',
    art: 'circles',
    sections: [
      { heading: 'Check common questions', body: 'The FAQ covers browsing, finding information, and contacting the center.' },
      { heading: 'Share the details', body: 'For a question about a particular guide, include its title and describe what you need to know on the contact page.' },
    ],
  },
];

export const services = [
  { title: 'Information navigation', icon: 'compass', tone: 'sage', description: 'Find a starting point through organized topics and clear, practical guidance.', category: 'getting-started' },
  { title: 'Support pathways', icon: 'heart', tone: 'peach', description: 'Explore how to identify the kind of support that fits your question.', category: 'programs-support' },
  { title: 'Learning guides', icon: 'book', tone: 'sand', description: 'Use approachable guides to build knowledge and evaluate resources.', category: 'learning-resources' },
  { title: 'Question support', icon: 'messages', tone: 'blue', description: 'Find answers to common questions and prepare a focused inquiry.', category: 'help-navigation' },
];

export const faqs = [
  { question: 'What can I find on this website?', answer: 'The resource library contains sample guides about getting started, finding support, learning, and navigating the site.' },
  { question: 'How do I find information on a specific topic?', answer: 'Open the Information page and enter a keyword in the search field. You can also select a category to narrow the results.' },
  { question: 'Do I need an account to browse?', answer: 'No account is needed to browse this sample website. All guides and FAQs are available directly.' },
  { question: 'How can I contact the center?', answer: 'Visit Contact us to prepare an email inquiry. The displayed email address is a placeholder until the organization provides its official details.' },
  { question: 'Can I suggest a correction to a guide?', answer: 'Yes. Use the contact page to prepare a message that includes the guide title and the detail you believe needs review.' },
];

export function getCategory(id) {
  return categories.find((category) => category.id === id);
}
