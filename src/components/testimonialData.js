import chad from '../assets/testimonials/chad.webp'
import peter from '../assets/testimonials/peter.webp'
import marina from '../assets/testimonials/marina.webp'
import eszter from '../assets/testimonials/eszter.webp'

// Client testimonials, shared by the desktop and phone layouts.
// TODO(copy): the avatars are small stand-ins cropped from the mock-up; swap in
// the real photos (square, at least 200px) in src/assets/testimonials/.
// Peter Ellis's role is still the mock-up's "Lorem ipsum".
export const TESTIMONIALS = [
  {
    name: 'Chad Gibson',
    role: 'Business Consultant',
    avatar: chad,
    quote:
      'Jen is truly amazing! She took my vision for the project and brought my ideas to life. She is a dream to communicate with, offers expert advice, and collaborates to make the project a success. She is timely in all tasks delegated. She helped in many areas of my business as an assistant beyond our original scope of work. Although my project is complete, I cannot wait to hire Jen again for the next one! Best experience on Upwork I have ever had!',
    tags: ['Landing Page', 'Social Media', 'Email Automation', 'Funnel'],
  },
  {
    name: 'Peter Ellis',
    role: 'Lorem ipsum',
    avatar: peter,
    quote:
      'Jenesia was an absolute delight to work with. Her ability to communicate, quality of work and attention to detail was brilliant. She successfully helped me complete my Kajabi pages. Thanks Jen.',
    tags: ['Landing Page'],
  },
  {
    name: 'Marina Alex',
    role: 'AI Consultant',
    avatar: marina,
    quote:
      'Jen did an amazing job! I highly recommend her to other online schools. She helped me build my online school on Kajabi from scratch, and it generated around $24K in just four months.',
    tags: ['Landing Page', 'Webinar', 'Social Media', 'Custom AI Workflow', 'Funnel', 'Email Automation'],
  },
  {
    name: 'Eszter G.',
    role: 'Yoga & Wellness Coach',
    avatar: eszter,
    quote:
      'Jen completed the mockup page setup perfectly, within the set time. Professional and thorough service, will definitely reach out in the future if such services will be needed. Thank you Jen!',
    tags: ['Landing Page'],
  },
]
