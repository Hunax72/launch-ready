import photographyPoster from '../assets/works/photography-preview.webp'
import photographyVideo from '../assets/works/case-photography.mp4'
import swayPoster from '../assets/works/case-sway-poster.webp'
import swayVideo from '../assets/works/case-sway.mp4'

// The case studies, shared by the card carousel and the expanded view. To add
// one, add an entry; `sales`, `summary` and `steps` are optional.
export const CASES = [
  {
    client: 'Matthew Jordan Smith',
    project: 'Photography Breakthrough System',
    title: ['Photography', 'Breakthrough System,', 'Sales Page'],
    url: 'https://www.photographybreakthroughsystem.com/photography-breakthrough-system',
    // What the card shows: two title lines and its link
    card: {
      lines: ['Photography Breakthrough System', 'Sales page'],
      url: 'https://www.photographybreakthroughsystem.com/',
    },
    colors: ['#455459', '#4f8ea3', '#e8705a'],
    cardColors: ['#344f5b', '#b34b3c'],
    poster: photographyPoster,
    video: photographyVideo,
    sales: '$20,000+ Sales',
    steps: [
      ['Payment Plans (3 & 6 Months)', 'Introduced 3 and 6 month payment options to make enrollment more accessible.'],
      ['Weekly Live Coaching', 'Suggested to include weekly live sessions alongside the course, with replays added to the course library for ongoing access.'],
      ['$100 Limited-Time Bonus', 'Added a $100 off coupon via QR code on the webinar’s final slide, valid for the next 7 days to encourage immediate enrollment.'],
      ['Podcast-First Funnel Strategy', 'Redirected leads to the podcast instead of sending them directly to the sales campaign, allowing the course offer to be introduced to a larger, more engaged audience.'],
    ],
  },
  {
    client: 'Marina Alex',
    project: 'The SWAY Academy',
    title: ['The SWAY Academy,', 'Agile for SMBs'],
    url: 'https://www.swaysystem.com/',
    card: {
      lines: ['The SWAY Academy,', 'Agile for SMBs'],
      url: 'https://www.swaysystem.com/',
    },
    colors: ['#1f2d45', '#1f2d45', '#1996a8'],
    cardColors: ['#1f2d45', '#1996a8'],
    poster: swayPoster,
    video: swayVideo,
    // from the client's own page
    summary:
      'The SWAY Academy teaches consultants, founders, and leaders how to replace outdated management with the Simple Way to run modern organizations.',
  },
]

// The case at any position of the endless carousel (negative ones too).
export const caseAt = (position) => ((position % CASES.length) + CASES.length) % CASES.length
