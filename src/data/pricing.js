export const plans = [
  {
    id: 'basic',
    name: 'Basic',
    price: 39,
    period: '/mo',
    tagline: 'Gym access & core facilities',
    popular: false,
    accent: 'border-border',
    features: [
      { text: 'Full gym floor access', included: true },
      { text: 'Locker room & showers', included: true },
      { text: 'Cardio zone (all equipment)', included: true },
      { text: 'Group fitness classes', included: false },
      { text: 'Body composition scans', included: false },
      { text: 'Personal training sessions', included: false },
      { text: 'Nutrition consultation', included: false },
    ],
    cta: 'Join Basic',
    ctaStyle: 'outline',
  },
  {
    id: 'premium',
    name: 'Premium',
    price: 69,
    period: '/mo',
    tagline: 'Our most popular plan',
    popular: true,
    accent: 'border-neon-green',
    features: [
      { text: 'Full gym floor access', included: true },
      { text: 'Locker room & showers', included: true },
      { text: 'Cardio zone (all equipment)', included: true },
      { text: 'Unlimited group classes', included: true },
      { text: 'Body composition scans', included: true },
      { text: 'Personal training sessions', included: false },
      { text: 'Nutrition consultation', included: false },
    ],
    cta: 'Join Premium',
    ctaStyle: 'primary',
  },
  {
    id: 'elite',
    name: 'Elite',
    price: 129,
    period: '/mo',
    tagline: 'Maximum results guaranteed',
    popular: false,
    accent: 'border-neon-red',
    features: [
      { text: 'Full gym floor access', included: true },
      { text: 'Locker room & showers', included: true },
      { text: 'Cardio zone (all equipment)', included: true },
      { text: 'Unlimited group classes', included: true },
      { text: 'Body composition scans', included: true },
      { text: '4 x PT sessions per month', included: true },
      { text: 'Nutrition consultation', included: true },
    ],
    cta: 'Join Elite',
    ctaStyle: 'red',
  },
];

export const ptAddon = {
  name: 'Personal Training',
  price: 55,
  period: '/session',
  tagline: 'Add on to any plan',
  description:
    'Book individual sessions with any of our certified personal trainers. Fully flexible — schedule as many or as few sessions as you need.',
  features: [
    '1-on-1 expert coaching',
    'Goal-specific programming',
    'Nutritional guidance',
    'Progress tracking & reports',
  ],
  cta: 'Book a Session',
};

export const faqItems = [
  {
    q: 'Can I cancel my membership at any time?',
    a: 'Yes. All memberships are month-to-month with no lock-in contracts. You can cancel online or at the front desk with 30 days notice.',
  },
  {
    q: 'Is there a joining fee?',
    a: 'There is a one-time $25 administration fee for new memberships. This is waived during promotional periods.',
  },
  {
    q: 'Can I pause my membership?',
    a: 'Yes. You can freeze your membership for up to 3 months per year for medical reasons or travel. Contact our team to arrange.',
  },
  {
    q: 'Do group classes cost extra on the Basic plan?',
    a: 'Group HIIT classes and other studio classes are included in the Premium and Elite plans. Basic members can purchase class passes at $10 each.',
  },
  {
    q: 'What is the free trial?',
    a: 'New members can access the full facility for one free day with no obligation. Book your free trial via the Contact page.',
  },
  {
    q: 'Are personal training sessions transferable?',
    a: 'Elite plan PT sessions do not roll over month to month. Add-on sessions purchased separately are valid for 90 days.',
  },
];
