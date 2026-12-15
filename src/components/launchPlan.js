export const QUESTIONS = [
  {
    key: 'stage',
    title: 'Where are you right now?',
    options: [
      ['launch', 'Preparing to launch'],
      ['selling', 'Already selling my offer'],
      ['agency', 'Running an agency'],
      ['growing', 'Growing my online presence'],
      ['clients', 'Managing multiple client projects'],
    ],
  },
  {
    key: 'support',
    title: 'What do you need help with?',
    multiple: true,
    options: [
      ['funnel', 'Launch & funnel building'],
      ['social', 'Social media management'],
      ['creative', 'Creative & video production'],
      ['outsource', 'Outsourced client projects'],
    ],
  },
  {
    key: 'struggles',
    title: 'What’s your biggest struggle?',
    multiple: true,
    options: [
      ['direction', 'I don’t know where to start'],
      ['time', 'I don’t have time to do it all'],
      ['setup', 'My current setup needs improvement'],
      ['content', 'I can’t keep up with content'],
      ['execution', 'I need reliable execution support'],
      ['capacity', 'My agency needs extra hands'],
    ],
  },
  {
    key: 'timing',
    title: 'When are you looking to get started?',
    options: [
      ['now', 'ASAP'],
      ['weeks', 'Within 2–4 weeks'],
      ['months', 'Within 1–3 months'],
      ['exploring', 'Just exploring for now'],
    ],
  },
]

const PLANS = {
  funnel: {
    title: 'Launch & Funnel Building',
    description: 'You have an offer to put out into the world. Let’s bring everything together with a strategic, professionally built funnel that guides your audience toward becoming customers.',
    deliverables: [
      'Offer and launch strategy',
      'Sales page design and development',
      'Complete funnel setup and build',
      'Platform setup, automation, and integrations',
    ],
    service: 'Funnel Strategy + Design + Build',
  },
  social: {
    title: 'Social Media Management & Creative Production',
    description: 'Your brand deserves to show up consistently. Let’s take content creation and social media execution off your plate so you can focus on growing your business.',
    deliverables: [
      'Social media management',
      'Content planning and preparation',
      'Graphic and creative production',
      'Video editing and content assets',
    ],
    service: 'Social Media + Creative Production',
  },
  agency: {
    title: 'White-Label Agency Support',
    description: 'Your agency has projects to deliver and clients to keep happy. Get reliable behind-the-scenes support to help execute your projects while you focus on running and growing your agency.',
    service: 'White-Label Outsourced Support',
  },
  funnelSocial: {
    title: 'Launch & Funnel + Social Media Management',
    description: 'A launch-ready offer needs a consistent online presence to get in front of the right people. Let’s bring your funnel and social media together.',
    deliverables: [
      'Offer and launch strategy',
      'Sales page and funnel development',
      'Social media management',
      'Content planning and publishing support',
    ],
    service: 'Launch Strategy + Funnel Building + Social Media Management',
  },
  funnelCreative: {
    title: 'Launch & Funnel + Creative Support',
    description: 'Your funnel needs compelling creative assets to support your launch. Let’s build the funnel and create the content that brings your offer to life.',
    deliverables: [
      'Offer and launch strategy',
      'Sales page and funnel development',
      'Creative assets and graphics',
      'Video editing and launch content',
    ],
    service: 'Funnel Building + Creative Production',
  },
}

const AGENCY_DELIVERABLES = [
  ['funnel', 'Funnel building and sales pages'],
  ['social', 'Social media management'],
  ['creative', 'Creative production and video editing'],
]

const STRUGGLES = {
  direction: ['Let’s give your ideas a clear direction and decide what to tackle first.', 'give your project a clear direction'],
  time: ['Let’s take some of the workload off your plate so you have more time for your business.', 'take work off your plate'],
  setup: ['Let’s review what you already have, find the gaps, and make your setup work better together.', 'improve your current setup'],
  content: ['Let’s put a plan in place to help you show up consistently and keep content moving.', 'build a consistent content schedule'],
  execution: ['You know what needs to get done. Let’s turn those plans into finished work.', 'turn your plans into finished work'],
  capacity: ['Get reliable extra capacity to keep client projects moving while you focus on your agency.', 'add capacity for client projects'],
}

const TIMELINES = {
  now: 'Ready to get started now',
  weeks: 'Planning to get started soon',
  months: 'Preparing for an upcoming project',
  exploring: 'Exploring the right support for your business',
}

const listFormat = new Intl.ListFormat('en', { type: 'conjunction' })

function selectPlan(stage, support) {
  if (stage === 'agency' || stage === 'clients' || support.includes('outsource')) {
    const deliverables = AGENCY_DELIVERABLES.filter(([key]) => support.includes(key)).map(([, label]) => label)
    return {
      ...PLANS.agency,
      deliverables: deliverables.length ? deliverables : ['Customized project support based on your client workload'],
    }
  }

  if (!support.includes('funnel')) return PLANS.social

  const creative = support.includes('creative')
  if (support.includes('social')) {
    return creative ? {
      ...PLANS.funnelSocial,
      deliverables: [...PLANS.funnelSocial.deliverables, 'Creative production and video editing'],
    } : PLANS.funnelSocial
  }
  return creative ? PLANS.funnelCreative : PLANS.funnel
}

export function recommendationFor(answers) {
  if (!QUESTIONS.every(({ key }) => answers[key]?.length)) return null

  const { stage, support, struggles, timing } = answers
  const messages = Object.entries(STRUGGLES).filter(([key]) => struggles.includes(key)).map(([, message]) => message)
  return {
    ...selectPlan(stage[0], support),
    personalization: messages.length === 1
      ? messages[0][0]
      : `We can ${listFormat.format(messages.map(([, action]) => action))}.`,
    timeline: TIMELINES[timing[0]],
  }
}
