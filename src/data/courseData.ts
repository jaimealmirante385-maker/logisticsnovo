export const CHECKOUT_URL = 'https://checkout.escalepay.com/5220279';
export const COURSE_PRICE = 'R147';
export const COURSE_PRICE_VALUE = 147;

export const COURSE_IMAGES = {
  heroDurban: '/src/assets/images/hero_durban_port_1798314370374.jpg',
  capeTownPort: '/src/assets/images/cape_town_port_1798314370316.jpg',
  procurementPractice: '/src/assets/images/procurement_practice_1798314370075.jpg',
  instructorThabo: '/src/assets/images/instructor_thabo_1798314370172.jpg',
} as const;

export const NAV_LINKS = [
  { href: '#about', label: 'About' },
  { href: '#curriculum', label: 'Curriculum' },
  { href: '#format', label: 'Format' },
  { href: '#faqs', label: 'FAQs' },
] as const;

export interface CourseModule {
  number: string;
  title: string;
  description: string;
}

export const COURSE_MODULES: CourseModule[] = [
  {
    number: '01',
    title: 'Introduction to Logistics and Procurement',
    description:
      'Understand the core ideas and how buying, storing and moving goods fit together.',
  },
  {
    number: '02',
    title: 'Procurement Management',
    description:
      'Plan purchases, request quotations, compare offers and follow up on orders.',
  },
  {
    number: '03',
    title: 'Supplier Management and Negotiation',
    description:
      'Build supplier relationships and prepare clear, practical negotiations.',
  },
  {
    number: '04',
    title: 'Inventory and Stock Management',
    description:
      'Track stock movement, avoid shortages and carry out reliable stock counts.',
  },
  {
    number: '05',
    title: 'Warehouse Management',
    description:
      'Explore receiving, storage, organisation and the dispatch of goods.',
  },
  {
    number: '06',
    title: 'Transportation and Distribution',
    description:
      'Learn the basics of planning deliveries and coordinating the movement of goods.',
  },
  {
    number: '07',
    title: 'Supply Chain Management',
    description:
      'See how suppliers, operations, transport and customers connect across a supply chain.',
  },
  {
    number: '08',
    title: 'Materials Management',
    description:
      'Classify, code and keep track of the materials used in daily operations.',
  },
  {
    number: '09',
    title: 'Excel for Logistics and Procurement',
    description:
      'Use practical spreadsheets to organise stock, supplier and purchasing information.',
  },
  {
    number: '10',
    title: 'Cost Control and Operations',
    description:
      'Identify common operational costs and follow the performance of logistics activities.',
  },
];

export const AUDIENCE_LIST: string[] = [
  'Students preparing to enter the workforce',
  'Job seekers targeting supply chain and admin roles',
  'Entrepreneurs managing stock and suppliers',
  'Logistics professionals refreshing core fundamentals',
  'People interested in procurement and purchasing',
  'Beginners building practical operational knowledge',
];

export interface FormatFeature {
  title: string;
  description: string;
}

export const FORMAT_FEATURES: FormatFeature[] = [
  {
    title: '100% Online Training',
    description: 'Learn from home, work or wherever you have internet access.',
  },
  {
    title: 'Recorded Video Lessons',
    description: 'Revisit every recorded lesson whenever you want to review a topic.',
  },
  {
    title: 'Learn at Your Own Pace',
    description: 'Move through all ten modules on a schedule that fits your life.',
  },
  {
    title: 'Phone & Computer Access',
    description: 'Study comfortably on your smartphone, tablet or laptop.',
  },
  {
    title: 'Access After Confirmation',
    description: 'Course access details are delivered once your payment is confirmed.',
  },
];

export const OFFER_INCLUDES: string[] = [
  'All 10 structured course topics',
  'Recorded video lessons you can revisit',
  '100% online, self-paced study',
  'Study on your phone or computer',
  'Access sent after payment confirmation',
];

export interface FaqItem {
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'How does the online course work?',
    answer:
      'The course is organised into recorded video lessons covering ten practical topics. Once you receive access after payment confirmation, work through each lesson at a pace that suits you.',
  },
  {
    question: 'Is the course suitable for beginners?',
    answer:
      'Yes. It starts from zero with an introduction to logistics and procurement before building step by step into purchasing, warehousing, inventory, Excel and cost control.',
  },
  {
    question: 'Are the lessons recorded?',
    answer:
      'Yes. The training is made up of recorded video lessons that you can pause, replay and revisit while studying.',
  },
  {
    question: 'How do I enrol and access the course?',
    answer:
      'Click any Enrol Now button on this page to complete your payment securely via our checkout page. Once payment is confirmed, your course access details are sent directly to you.',
  },
  {
    question: 'How much does the course cost?',
    answer:
      'The current special offer price is a once-off payment of R147 for full access to all ten course topics.',
  },
];
