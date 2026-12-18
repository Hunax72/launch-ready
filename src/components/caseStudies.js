import photographyPoster from '../assets/works/photography-preview.webp'
import swayPoster from '../assets/works/case-sway-poster.webp'
import matthewSalesStill from '../assets/case studies/posters/Matthew Jordan Smith - SALES PAGE.webp'
import marinaSwayStill from '../assets/case studies/posters/Marina Alex - Agile for SMBs.webp'

import matthewSalesVideo from '../assets/case studies/Matthew Jordan Smith - SALES PAGE.mp4'
import matthewWebinarVideo from '../assets/case studies/Matthew Jordan Smith - WEBINAR LEADS.mp4'
import danniRegistrationVideo from '../assets/case studies/Danni Pomplun - REGISTRATION PAGE.mp4'
import danniHomeVideo from '../assets/case studies/Danni Pomplun - HOME PAGE.mp4'
import carynSalesVideo from '../assets/case studies/Caryn Meininger - SALES PAGE.mp4'
import carynMixerVideo from '../assets/case studies/Caryn Meininger - Caryn Meininger.mp4'
import melindaLeadGenVideo from '../assets/case studies/Melinda Willingham - LEAD  GEN AND FUNNEL.mp4'
import melindaProgramVideo from '../assets/case studies/Melinda Willingham - 6 WEEK PROGRAM.mp4'
import gretchenSalesVideo from '../assets/case studies/Gretchen Hawley - SALES PAGE.mp4'
import amyProgramVideo from '../assets/case studies/Amy Johnston - PROGRAM BUILD.mp4'
import amySocialVideo from '../assets/case studies/Amy Johnston - SOCIAL MEDIA AND STRATEGIC MARKETING.mp4'
import marinaSwayVideo from '../assets/case studies/Marina Alex - Agile for SMBs.mp4'
import steffInstagramVideo from '../assets/case studies/Steff Roden - PERSONAL BLEND.mp4'
import anaInkdVideo from '../assets/case studies/Ana James - INKD SMP.mp4'
import anaConcealcoVideo from '../assets/case studies/Ana James - CONCEALCO.mp4'
import chadContentVideo from '../assets/case studies/Chad Gibson - MULTIPLATFORM 365 DAY.mp4'
import michelleSaasVideo from '../assets/case studies/Michelle Fernandez - WHITELABEL FUNNEL SYSTEM.mp4'
import wencheMembershipVideo from '../assets/case studies/Wenche Beard - CUSTOM BUILT MEMBERSHIP EXPERIENCE.mp4'

import matthewWebinarStill from '../assets/case studies/posters/Matthew Jordan Smith - WEBINAR LEADS.webp'
import danniRegistrationStill from '../assets/case studies/posters/Danni Pomplun - REGISTRATION PAGE.webp'
import danniHomeStill from '../assets/case studies/posters/Danni Pomplun - HOME PAGE.webp'
import carynSalesStill from '../assets/case studies/posters/Caryn Meininger - SALES PAGE.webp'
import carynMixerStill from '../assets/case studies/posters/Caryn Meininger - Caryn Meininger.webp'
import melindaLeadGenStill from '../assets/case studies/posters/Melinda Willingham - LEAD  GEN AND FUNNEL.webp'
import melindaProgramStill from '../assets/case studies/posters/Melinda Willingham - 6 WEEK PROGRAM.webp'
import gretchenSalesStill from '../assets/case studies/posters/Gretchen Hawley - SALES PAGE.webp'
import amyProgramStill from '../assets/case studies/posters/Amy Johnston - PROGRAM BUILD.webp'
import amySocialStill from '../assets/case studies/posters/Amy Johnston - SOCIAL MEDIA AND STRATEGIC MARKETING.webp'
import steffInstagramStill from '../assets/case studies/posters/Steff Roden - PERSONAL BLEND.webp'
import anaInkdStill from '../assets/case studies/posters/Ana James - INKD SMP.webp'
import anaConcealcoStill from '../assets/case studies/posters/Ana James - CONCEALCO.webp'
import chadContentStill from '../assets/case studies/posters/Chad Gibson - MULTIPLATFORM 365 DAY.webp'
import michelleSaasStill from '../assets/case studies/posters/Michelle Fernandez - WHITELABEL FUNNEL SYSTEM.webp'
import wencheMembershipStill from '../assets/case studies/posters/Wenche Beard - CUSTOM BUILT MEMBERSHIP EXPERIENCE.webp'

// The case studies, shared by the card carousel and the expanded view. To add
// one, add an entry; `poster`, `still`, `url`, `badges`, `summary` and `steps` are optional.
export const CASES = [
  {
    client: 'Matthew Jordan Smith',
    project: 'Photography Breakthrough System',
    title: ['Photography', 'Breakthrough System,', 'Sales Page'],
    url: 'https://www.photographybreakthroughsystem.com/photography-breakthrough-system',
    card: {
      lines: ['Photography Breakthrough System', 'Sales page'],
      url: 'https://www.photographybreakthroughsystem.com/photography-breakthrough-system',
    },
    colors: ['#455459', '#4f8ea3', '#e8705a'],
    cardColors: ['#47545a', '#4f8ea3', '#e97967'],

    cardUrl: '#e97967',

    cardFrame: ['#47585e', '#7fa3b2', '#bdd4db'],
    poster: photographyPoster,
    video: matthewSalesVideo,
    still: matthewSalesStill,
    badges: [{ icon: 'cart', text: '$20,000+ Sales' }],
    steps: [
      ['Payment Plans (3 & 6 Months)', 'Introduced 3 and 6 month payment options to make enrollment more accessible.'],
      ['Weekly Live Coaching', 'Suggested to include weekly live sessions alongside the course, with replays added to the course library for ongoing access.'],
      ['$100 Limited-Time Bonus', 'Added a $100 off coupon via QR code on the webinar’s final slide, valid for the next 7 days to encourage immediate enrollment.'],
      ['Podcast-First Funnel Strategy', 'Redirected leads to the podcast instead of sending them directly to the sales campaign, allowing the course offer to be introduced to a larger, more engaged audience.'],
    ],
  },
  {
    client: 'Matthew Jordan Smith',
    project: 'Photography Breakthrough Workshop',
    title: ['Photography', 'Breakthrough Workshop,', 'Webinar Leads'],
    url: 'https://www.photographybreakthroughsystem.com/photography-breakthrough-workshop',
    card: {
      lines: ['Photography Breakthrough Workshop', 'Webinar leads'],
      url: 'https://www.photographybreakthroughsystem.com/photography-breakthrough-workshop',
    },
    colors: ['#455459', '#4f8ea3', '#e8705a'],
    cardColors: ['#47545a', '#4f8ea3', '#e97967'],

    cardUrl: '#e97967',

    cardFrame: ['#47585e', '#7fa3b2', '#bdd4db'],
    video: matthewWebinarVideo,
    still: matthewWebinarStill,
    badges: [
      { icon: 'globe', text: '700+ Leads' },
      { icon: 'users', text: '100 webinar attendees' },
      { icon: 'dollar', text: '$0.80', subtext: 'cost per lead' },
    ],
    steps: [
      ['Targeted Social & Paid Traffic', 'Organic social content and Meta Ads drive cold, qualified traffic to struggling photographers, the exact audience the funnel is built to convert.'],
      ['Free 3-Day Live Workshop', 'A live Zoom training, "Consistent Bookings Workshop," positioned around clarity over cookie-cutter tactics, captures leads by promising a clear breakdown of why their business isn’t booking consistent clients.'],
      ['Workbook, Replays & Private Community', 'Registrants get a downloadable results workbook, session replays, and access to a workshop-only Facebook group, assets that deepen engagement and keep leads warm long after the training ends.'],
      ['Workshop to Course Pipeline', 'The free workshop bridges directly into the paid Photography Breakthrough System, inviting warmed-up attendees to enroll; the sales page has since driven $20,000+ in revenue.'],
    ],
  },
  {
    client: 'Danni Pomplun',
    project: "Men's Coaching & Yoga · Seeker + Sage",
    title: ["Men's Circle,", 'Registration Page'],
    url: 'https://www.dannipomplun.com/mens-circle-space-for-men',
    card: {
      lines: ["Men's Circle,", 'Registration page'],
      url: 'https://www.dannipomplun.com/mens-circle-space-for-men',
    },
    colors: ['#3d2c1e', '#6f5236', '#a87d4f'],
    cardColors: ['#301e07', '#987b48'],

    cardUrl: '#4c3928',

    cardFrame: ['#44270d', '#8a6a4a', '#e5dad3'],
    video: danniRegistrationVideo,
    still: danniRegistrationStill,
    badges: [
      { icon: 'cart', text: '$25,000+ Sales' },
      { icon: 'chart', text: '30 qualified leads' },
    ],
    steps: [
      ['Newsletter Invite', 'Visitors enter through a newsletter, building trust before receiving invitations to free circles, coaching programs, and paid offers.'],
      ['Free First Experience', "Reduced friction by offering first-time attendees a complimentary Men's Circle, encouraging participation before paid enrollment."],
      ['Pay-What-You-Want Model', 'Implemented a flexible pricing strategy that encouraged commitment while allowing participants to contribute at a value meaningful to them.'],
    ],
  },
  {
    client: 'Danni Pomplun',
    project: "Men's Coaching & Yoga · Seeker + Sage",
    title: ['Danni Pomplun Yoga,', 'Home Page'],
    url: 'https://www.dannipomplun.com/',
    card: {
      lines: ['Danni Pomplun Yoga,', 'Home page'],
      url: 'https://www.dannipomplun.com/',
    },
    colors: ['#3d2c1e', '#6f5236', '#a87d4f'],
    cardColors: ['#301e07', '#987b48'],

    cardUrl: '#4c3928',

    cardFrame: ['#44270d', '#8a6a4a', '#e5dad3'],
    video: danniHomeVideo,
    still: danniHomeStill,
    badges: [{ icon: 'globe', text: '30,000+ Traffic' }],
    steps: [
      ['Brand Authority Hub', "Established a central website that introduces Danni's philosophy while serving as the primary entry point into the coaching ecosystem."],
      ['Newsletter Signup', 'Encourages visitors to join the email list, nurturing long-term relationships before presenting coaching offers.'],
      ['Invited Into Offers', "From the newsletter, subscribers are invited into the free first Men's Circle, pay-what-you-want circles, and 1:1 coaching."],
    ],
  },
  {
    client: 'Caryn Meininger',
    project: 'Live Event Experience',
    title: ['Live Iconic Live,', 'Sales Page'],
    url: 'https://www.carynmeininger.com/live-iconic-live-main-sales-page-1',
    card: {
      lines: ['Live Iconic Live,', 'Sales page'],
      url: 'https://www.carynmeininger.com/live-iconic-live-main-sales-page-1',
    },
    colors: ['#2b261d', '#6e5833', '#b8944f'],
    cardColors: ['#1d160b', '#bf9c56'],

    cardUrl: '#ccaa60',

    cardFrame: ['#2e2b26', '#8a8479', '#d9d6d0'],
    video: carynSalesVideo,
    still: carynSalesStill,
    badges: [
      { icon: 'cart', text: '$52,000+ Sales' },
      { icon: 'users', text: '100 live event attendees' },
    ],
    steps: [
      ['Email + Free Speakeasy Mixer', 'Email campaigns promoted a complimentary Speakeasy Mixer, capturing qualified leads and introducing attendees to the Live Iconic Live experience.'],
      ['The Velvet Hour', 'A premium General Admission ticket paired with an exclusive Velvet Hour networking experience, creating an accessible first purchase.'],
      ['Live Iconic Live', 'The flagship two-day business event, positioned as the core offer within a value-driven event funnel.'],
      ['VIP Experience Upsell', 'Introduced a post-purchase VIP offer featuring a private yacht mastermind, priority seating, and exclusive experiences to increase average order value.'],
    ],
  },
  {
    client: 'Caryn Meininger',
    project: 'Live Event Experience',
    title: ['The Speakeasy', 'Virtual Mixer'],
    url: 'https://www.carynmeininger.com/the-speakeasy-virtual-mixer-registration',
    card: {
      lines: ['The Speakeasy', 'Virtual mixer'],
      url: 'https://www.carynmeininger.com/the-speakeasy-virtual-mixer-registration',
    },
    colors: ['#2b261d', '#6e5833', '#b8944f'],
    cardColors: ['#1d160b', '#bf9c56'],

    cardUrl: '#ccaa60',

    cardFrame: ['#2e2b26', '#8a8479', '#d9d6d0'],
    video: carynMixerVideo,
    still: carynMixerStill,
    badges: [{ icon: 'users', text: '30/30 Spots Filled' }],
    steps: [
      ['Free Virtual Event', 'A complimentary online mixer designed to introduce attendees to the Live Iconic experience through meaningful conversations and connection.'],
      ['Exclusive Velvet Hour', 'An invite-only networking experience included with General Admission, creating added value for ticket holders.'],
      ['Two-Day Live Business Event', 'A premium in-person experience featuring immersive sessions, networking, and transformational workshops.'],
      ['VIP Experience Upsell', 'Added an exclusive VIP tier featuring a private yacht mastermind, priority seating, and premium event perks.'],
    ],
  },
  {
    client: 'Melinda Willingham',
    project: 'Physician Wellbeing & Coaching',
    title: ['Flourish Beyond Medicine,', 'Lead Gen and Funnel'],
    url: 'https://www.flourishbeyondmedicine.com/flourish-beyond-medicine',
    card: {
      lines: ['Flourish Beyond Medicine,', 'Lead gen and funnel'],
      url: 'https://www.flourishbeyondmedicine.com/flourish-beyond-medicine',
    },
    colors: ['#018082', '#1a9ca1', '#a6d8da'],
    cardColors: ['#06898c', '#99d0d2'],

    cardUrl: '#5da8ae',

    cardFrame: ['#299699', '#7fc3c5', '#d2e8e9'],
    video: melindaLeadGenVideo,
    still: melindaLeadGenStill,
    badges: [
      { icon: 'cart', text: '$6,000+ Sales' },
      { icon: 'globe', text: '1000+ Leads' },
      { icon: 'dollar', text: '$4.16', subtext: 'cost per lead' },
    ],
    steps: [
      ['Highly Specialized Target Audience', 'Built the strategy around a narrow, high-intent niche: mid-career women physicians seeking financial freedom and fulfillment beyond clinical practice.'],
      ['Fun Quiz, Collaborative Webinars, Paid Community', 'Created a lead-generation funnel consisting of a quiz, educational and collaborative webinars, and pdf resources, each capturing a different type of lead and pulling them onto the list and into the nurture flow.'],
      ['Full-Funnel Traffic & Retargeting', 'Ran Meta ads, AI-assisted creative, with active monitoring and smart retargeting funnels. On organic, a simple but smart play: spotting monthly trends, riding the content already gaining traction, and doubling down on winners, high reach without the heavy spend or effort.'],
      ['Paid Community that Converts', 'Added a paid private community as a low-ticket entry offer, converting free leads into paying members. It brings in recurring income and warms the audience for the higher-ticket program and coaching.'],
    ],
  },
  {
    client: 'Melinda Willingham',
    project: 'Physician Wellbeing & Coaching',
    title: ['Flourish Beyond Medicine,', '6 Week Program'],
    url: 'https://www.flourishbeyondmedicine.com/flourish-beyond-medicine',
    card: {
      lines: ['Flourish Beyond Medicine,', '6 week program'],
      url: 'https://www.flourishbeyondmedicine.com/flourish-beyond-medicine',
    },
    colors: ['#018082', '#1a9ca1', '#a6d8da'],
    cardColors: ['#05888b', '#99d0d2'],

    cardUrl: '#5da8ae',

    cardFrame: ['#299699', '#7fc3c5', '#d2e8e9'],
    video: melindaProgramVideo,
    still: melindaProgramStill,
    badges: [{ icon: 'laptop', text: '15+ Hours', subtext: 'of premium learning content produced, designed and supported' }],
    steps: [
      ['AI-Assisted Course Production', 'Built AI-assisted workflows for curriculum, lessons, slides, voiceovers, worksheets, and supporting materials, reducing production time for a busy physician expert.'],
      ['Built More Value Around the Core Program', 'Built the layers around the core curriculum, from the foundational reading library and onboarding experience to ongoing community support and personalized next-step guidance, giving Dr. Melinda a more valuable, differentiated offer without relying solely on additional course content.'],
      ['Created Higher-Value Paths Beyond the Core Course', 'Built VIP bi-weekly physician coaching and a private mentorship offer, giving Dr. Melinda opportunities to deepen client support while creating additional revenue streams beyond the core program.'],
      ['Turned Emerging Demand Into a New Opportunity', 'After seeing interest from non-physician professionals in the medical field, we began developing a separate experience in beta, testing the right format and positioning before committing to a larger expansion.'],
    ],
  },
  {
    client: 'Dr. Gretchen Hawley',
    project: 'Sclerosis Education & Physical Therapy',
    title: ['The MSing Link,', 'Sales Page'],
    url: 'https://www.drgretchenhawley.com/the-msing-link-program',
    card: {
      lines: ['The MSing Link,', 'Sales page'],
      url: 'https://www.drgretchenhawley.com/the-msing-link-program',
    },
    colors: ['#2b5f83', '#528eb8', '#e27427'],
    cardColors: ['#ef6808', '#4e8bb0'],

    cardUrl: '#f38b42',

    cardFrame: ['#d18552', '#b9a79a', '#9fb4c0'],
    video: gretchenSalesVideo,
    still: gretchenSalesStill,
    badges: [
      { icon: 'cart', text: '$2,000,000+ Sales' },
      { icon: 'laptop', text: '3 Programs Monetized' },
    ],
    steps: [
      ['Public + Private Community', 'Built a seamless community experience where free educational content attracts new members and an exclusive membership keeps them engaged through weekly challenges and continuous support.'],
      ['Strategic Launches + Offers Around the Calendar', 'Kept three core programs available year-round, then used two major launches, Birthday and Labor Day promotions, and rotating program campaigns to create urgency and refresh perceived value without relying on constant launches.'],
      ['One Launch, Seven Customer Journeys', 'Connected Email, Instagram, Facebook, YouTube, TikTok, Podcast, and The MSing Link app into distinct customer journeys, moving people from free MS Guide → challenges / low-ticket offers → Walking Webinar → flagship programs → membership depending on their stage and intent.'],
      ['Free First Month → Recurring Membership', 'Reduced the barrier to joining by offering the first month free while securing payment details for recurring billing, then giving members a clear path into the $167/month subscription alongside full-pay, 6-month, and 3-month payment options.'],
    ],
  },
  {
    client: 'Amy Johnston',
    project: 'Accredited Nursing Education · WCNS™ Accelerator',
    title: ['WCNS™ Accelerator,', 'Program Build'],
    url: 'https://wcnsinstitute.com/wcns-career-accelerator',
    card: {
      lines: ['WCNS™ Accelerator,', 'Program build'],
      url: 'https://wcnsinstitute.com/wcns-career-accelerator',
    },
    colors: ['#162442', '#353e5c', '#8f1d24'],
    cardColors: ['#0a2342', '#982226'],

    cardUrl: '#8e424a',

    cardFrame: ['#22243f', '#602736', '#b1888e', '#d8c4c7'],
    video: amyProgramVideo,
    still: amyProgramStill,
    badges: [
      { icon: 'laptop', text: '2 Digital Courses Built' },
      { icon: 'clock', text: '50+ hours of course content' },
    ],
    steps: [
      ['Accredited Continuing Education Program', 'Built and prepared a Nursing Board-accredited online education program, turning the training into a structured digital offer with institutional credibility and a complete student experience.'],
      ['Two Digital Courses Built Under Deadline', 'Produced two complete digital learning products under a tight launch deadline: a 40+ hour flagship program across 8 modules and 18+ lessons, plus a 21-chapter tripwire course with supporting PDF resources.'],
      ['AI-Powered Course Production Under Deadline', "Used AI-assisted workflows to turn the subject-matter expert's knowledge into lesson content, slide decks, email outlines, ElevenLabs voiceovers, video lessons, fillable worksheets, and AI Avatar removing the need of Amy recording the whole course."],
      ['Launch-Ready Final Product', 'Delivered a polished, fully assembled accredited education program ready for the client to launch, enroll students, and deliver, without having to manage the production work herself.'],
    ],
  },
  {
    client: 'Amy Johnston',
    project: 'Accredited Nursing Education · WCNS™ Accelerator',
    title: ['WCNS™ Accelerator,', 'Social Media and', 'Strategic Marketing'],
    url: 'https://www.instagram.com/nursewealthpath/',
    card: {
      lines: ['WCNS™ Accelerator,', 'Social media & marketing'],
      url: 'https://www.instagram.com/nursewealthpath/',
    },
    colors: ['#162442', '#353e5c', '#8f1d24'],
    cardColors: ['#0a2342', '#982226'],

    cardUrl: '#8e424a',

    cardFrame: ['#22243f', '#602736', '#b1888e', '#d8c4c7'],
    video: amySocialVideo,
    still: amySocialStill,
    badges: [{ icon: 'megaphone', text: '8-Week Launch Campaign' }],
    steps: [
      ['Free PDF → Tripwire Bundle → Flagship Course', 'The free lead magnet introduced the audience to the topic, the PDF + 21-chapter course bundle created a lower-commitment paid step, and the full 40-hour accredited program served as the premium offer.'],
      ['Instagram → A Weekly Conversion Journey', 'Structured the content to move the audience through a weekly journey: Awareness → Education → Trust → Interest → Action. Each week’s content had a defined purpose and CTA, while alternating visual templates created a consistent, recognizable Instagram presence.'],
      ['Strategic Email Launch System', 'Built the complete launch communication system across pre-launch, early access, public launch, cart close, buyer delivery, and post-purchase follow-up. Strategically segmented messaging by audience and buyer stage, using timed CTAs and tailored sequences to move prospects from anticipation → purchase → continued engagement.'],
    ],
  },
  {
    client: 'Marina Alex',
    project: 'The SWAY Academy · Agile for SMB',
    title: ['The SWAY Academy,', 'Agile for SMBs'],
    url: 'https://www.swaysystem.com/',
    card: {
      lines: ['The SWAY Academy,', 'Agile for SMBs'],
      url: 'https://www.swaysystem.com/',
    },
    colors: ['#1f2d45', '#1f4d63', '#1996a8'],
    cardColors: ['#0f1a30', '#298193'],

    cardUrl: '#427789',

    cardFrame: ['#22243f', '#602736', '#b1888e', '#d8c4c7'],
    poster: swayPoster,
    video: marinaSwayVideo,
    still: marinaSwayStill,
    badges: [
      { icon: 'cart', text: '$24,000+ sales in just 2 months' },
      { icon: 'chart', text: '10–16 SMB Clients' },
    ],
    steps: [
      ['Friends + Former Colleagues → First Audience', "Activated Marina's existing network of close friends and former colleagues by building a targeted contact list, capturing names and personal emails, and creating the foundation for ongoing email marketing and lead nurturing."],
      ['Two Ways In, Depending on Intent', 'Created two entry paths based on audience intent: a passive lead magnet for lower-intent prospects and a free masterclass for people ready to engage, with lead capture and email follow-up connecting both paths to the offer.'],
      ['Free Masterclass → Paid Program', 'Used the free masterclass as the bridge into Agile for SMBs, developing the registration experience, promotional emails, and follow-up sequence to educate prospects before presenting the paid program as the next step.'],
    ],
  },
  {
    client: 'Steff Roden',
    project: "Women's Empowerment & Abundance",
    title: ['@XOSTEFRODDEN', 'Instagram Growth,', 'Personal Brand'],
    url: 'https://www.instagram.com/xostefrodden/',
    card: {
      lines: ['@XOSTEFRODDEN', 'Instagram growth, personal brand'],
      url: 'https://www.instagram.com/xostefrodden/',
    },
    colors: ['#c9358e', '#9c2ea8', '#f0a63b'],
    cardColors: ['#f7338c', '#dd93c2'],

    cardUrl: '#f7338c',

    cardFrame: ['#f649a0', '#f19edf', '#f7d8f9'],
    video: steffInstagramVideo,
    still: steffInstagramStill,
    badges: [{ icon: 'instagram', text: 'From Zero to 40K+ Follower Growth' }],
    steps: [
      ['Luxury → Love → Abundance', 'Repositioned Instagram from broad luxury, wealth, and mindset content into a sharper niche around attracting successful men, abundance, feminine empowerment, and intentional dating.'],
      ['Content Built for Her Ideal Audience', 'Developed content around the aspirations, desires, and conversations of women seeking higher standards, greater abundance, successful relationships, and a luxury lifestyle, giving the account a clearer and more recognizable audience identity.'],
      ['End-to-End Instagram Growth Strategy', 'Managed the full content strategy: from content pillars, Reels and carousels, post timing, captions, thumbnails, visual direction, and publishing cadence, to create a cohesive Instagram presence designed to increase reach, profile discovery, and follower growth.'],
    ],
  },
  {
    client: 'Ana James',
    project: 'Paramedical Tattoos · InkSMP · ConcealCo',
    title: ['INKD SMP, Lead', 'Generation Funnel'],
    url: 'https://enquire.inkdsmp.com.au/',
    card: {
      lines: ['INKD SMP,', 'Lead generation funnel'],
      url: 'https://enquire.inkdsmp.com.au/',
    },
    colors: ['#4b573b', '#6d7c54', '#9aa67c'],
    cardColors: ['#6c765b', '#c2c8a7'],

    cardUrl: '#98a082',

    cardFrame: ['#8c947c', '#b5bba5', '#e2e5d8'],
    video: anaInkdVideo,
    still: anaInkdStill,
    badges: [
      { icon: 'cart', text: '$80,000+ Sales' },
      { icon: 'chart', text: '5 Conversions' },
    ],
    steps: [
      ['High-Ticket Meta Ads That Converted', 'Developed and managed the paid advertising strategy for InkdSMP, working closely with targeting, messaging, creative direction, and campaign optimization around the high-ticket SMP offer.'],
      ['Scaling the Brand Without Losing Consistency', 'Maintained the original brand presence while expanding into additional service-specific pages, developing distinct content and campaign directions without losing the visual identity, messaging, and consistency of the main brand.'],
      ['Fast-Built Booking Experiences (Design and Migration)', 'Designed and launched service-focused web pages through GHL AI Builder, incorporating booking appointments, custom hover interactions, polished UI/UX, and conversion-focused layouts. Built and iterated pages quickly while ensuring the experience remained consistent with the brand and connected to the marketing campaigns.'],
    ],
  },
  {
    client: 'Ana James',
    project: 'Paramedical Tattoos · InkSMP · ConcealCo',
    title: ['CONCEALCO, Lead', 'Generation Funnel'],
    url: 'https://enquire.concealco.com.au/',
    card: {
      lines: ['CONCEALCO,', 'Lead generation funnel'],
      url: 'https://enquire.concealco.com.au/',
    },
    colors: ['#380909', '#751414', '#a81c1c'],
    cardColors: ['#4c0707', '#910c0c'],

    cardUrl: '#744343',

    cardFrame: ['#790b0b', '#a85a5a', '#ebd0d0'],
    video: anaConcealcoVideo,
    still: anaConcealcoStill,
    badges: [{ icon: 'chart', text: '1,700+ Link Clicks | 140+ Messages', subtext: 'from Meta ads campaigns' }],
    steps: [
      ['Meta Ads Strategy & Optimisation', 'Built a message-first Meta strategy around scar and stretch mark concerns, continuously refining hooks, creative, detailed targeting, retargeting, and budget based on audience response. Ads were monitored daily with weekly reporting for transparent, collaborative optimisation.'],
      ['DM Funnel & Campaign Strategy', 'Made the DM funnel the primary treatment pathway to answer questions, reduce hesitation, and build confidence before booking. Supporting treatment-page, broad, and interest campaigns captured prospects at different levels of intent.'],
      ['Two Funnel Lead Generation Strategy', 'Built separate paid traffic pathways for treatment clients and industry professionals, directing each audience toward the relevant entry point and next-step offer based on their intent.'],
      ['5-Week Social Media Strategy for a High-Consideration Service', 'Built the 5-week content strategy around Pre-Launch → Social Proof → Conversion → Nurture because scar and stretch mark treatments require more trust than a typical beauty purchase. The sequence was designed to give prospects enough confidence to consider treatment before asking them to book.'],
    ],
  },
  {
    client: 'Chad Gibson',
    project: 'Strategic Advisor to CEOs · PerformPlan',
    title: ['@CHADGIBSONOFFICIAL', 'Multi-Platform, 365-Day', 'Content Strategy'],
    url: 'https://www.instagram.com/chadgibsonofficial/',
    card: {
      lines: ['@CHADGIBSONOFFICIAL', 'Multi-platform, 365-day content'],
      url: 'https://www.instagram.com/chadgibsonofficial/',
    },
    colors: ['#0f2d59', '#1c4a82', '#d2a137'],
    cardColors: ['#071d3b', '#163f75'],

    cardUrl: '#163f75',

    cardFrame: ['#102c4f', '#264774', '#768ca9'],
    video: chadContentVideo,
    still: chadContentStill,
    badges: [{ icon: 'puzzle', text: '365 Social Contents All Year Round' }],
    steps: [
      ['Executive Positioning → Strategic Content', "Built the 365-day content strategy around Chad's CEO-level positioning, carefully translating his expertise into content that educates, challenges, and builds authority, without reducing a strategic advisor's brand to generic social media."],
      ['One Strategy → Platform-Specific Execution', 'Translated the core brand strategy into three distinct content approaches, using Instagram for visual authority and education, LinkedIn for executive-level thought leadership, and X for concise, insight-driven commentary, so each platform felt native while reinforcing the same positioning.'],
      ['Instagram Built for Authority', 'Built @chadgibsonofficial as a deliberate authority-building system, combining Reels, carousels, strategic hooks, thumbnails, captions, and branded templates to turn complex leadership ideas into content that is visually compelling, credible, and easy for the right audience to engage with.'],
    ],
  },
  {
    client: 'Michelle Fernandez',
    project: 'Funnel Strategist · Optima Funnels',
    title: ['SaaS Snapshot Build,', 'White-Label Funnel System'],
    url: 'https://optimafunnels.com/',
    card: {
      lines: ['SaaS Snapshot Build,', 'White-label funnel system'],
      url: 'https://optimafunnels.com/',
    },
    colors: ['#d47717', '#e6580c', '#f59f1f'],
    cardColors: ['#fd8600', '#f12e0b'],

    cardUrl: '#f15036',

    cardFrame: ['#f48405', '#f0400a', '#f57e6b', '#fabeb4'],
    video: michelleSaasVideo,
    still: michelleSaasStill,
    badges: [{ icon: 'gear', text: '10+ Industries | Pre-Built Systems' }],
    steps: [
      ['Turned Funnel Expertise Into a SaaS', "Helped package Michelle's funnel strategy into OptimaFunnels, a white-labeled GHL platform that customers can purchase and use as a ready-made marketing system rather than hiring for a one-off funnel build."],
      ['Industry-Specific Systems, Ready to Customize', 'Built the platform with selectable themes, templates, and industry-specific configurations, giving each customer a relevant starting point without requiring a ground-up build.'],
      ['The Marketing Backend Comes Pre-Built', 'Set up the reusable infrastructure inside the snapshots, including forms, automations, lead magnets, webinar funnels, sales pages, templates, mockups, and customer journeys, with dynamic variables and custom elements built in so the system can be adapted without rebuilding each account from scratch.'],
      ['Built Once → Scaled Across Clients', 'Structured reusable snapshots and dynamic elements so the system could be adapted and deployed across accounts, creating a repeatable foundation for clients looking to turn their expertise into a scalable offer.'],
    ],
  },
  {
    client: 'Wenche Beard',
    project: 'Living Yoga Community',
    title: ['Living Yoga Community,', 'Custom-Built', 'Membership Experience'],
    url: 'https://www.livingyogacommunity.com/',
    card: {
      lines: ['Living Yoga Community,', 'Custom-built membership'],
      url: 'https://www.livingyogacommunity.com/',
    },
    colors: ['#634d3d', '#8c725e', '#b39a85'],
    cardColors: ['#5a352f', '#a2806c'],

    cardUrl: '#b89985',

    cardFrame: ['#bfa592', '#d9c9bb', '#f4efea'],
    video: wencheMembershipVideo,
    still: wencheMembershipStill,
    badges: [
      { icon: 'users', text: '40+ Enrolled' },
      { icon: 'clock', text: '40+ Hours Saved', subtext: 'vs platform switch' },
    ],
    steps: [
      ['Kajabi Course Library → Custom-Built Experience', "Recreated the course-library experience as a custom landing-page interface, allowing Wenche to achieve the more visual, structured design she wanted instead of being limited by Kajabi's native library layout."],
      ['Backdoor Access → Protected Content', 'The custom landing page could technically be viewed by anyone, so we created a workaround by linking each lesson to its protected Kajabi counterpart, keeping unpaid visitors locked out while preserving native lesson access and Mark as Complete functionality for members.'],
      ['Content That Keeps the Community Engaged', 'Published and supported blog content supported by email communications, giving members fresh educational resources while creating regular reasons to return to the platform and stay connected with the community.'],
      ['Relaunch → New Enrollment Opportunity', 'Supported the relaunch of the program with updated course presentation, promotional content, and email communications, creating a fresh campaign to reintroduce the offer and drive new enrollment.'],
    ],
  },
]

// The case at any position of the endless carousel (negative ones too).
export const caseAt = (position) => ((position % CASES.length) + CASES.length) % CASES.length
