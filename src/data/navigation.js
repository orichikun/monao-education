export const navigation = [
  { name: 'Home', path: '/' },
  {
    name: 'Language Program',
    children: [
      {
        name: 'Japanese Language Course',
        path: '/japanese-language-course',
        children: [
          { name: 'N5+N4', path: '/japanese-language-course/n5n4' },
          { name: 'N5', path: '/japanese-language-course/n5' },
          { name: 'N4', path: '/japanese-language-course/n4' },
        ],
      },
      // {
      //   name: 'IELTS Course',
      //   path: '/ielts-course',
      //   children: [
      //     { name: 'Road to IELTS', path: '/ielts-course/road-to-ielts' },
      //     { name: 'IELTS Day-Long Session Batch', path: '/ielts-course/day-long-session' },
      //     { name: 'IELTS Crash Course', path: '/ielts-course/crash' },
      //   ],
      // },
    ],
  },
  {
    name: 'Services',
    path: '/services',
    children: [
      // { name: 'IELTS Mock Test', path: '/ielts-mock-test' },
    ],
  },
  {
    name: 'Study Abroad',
    children: [
      { name: 'Study In Japan', path: '/study-abroad/japan' },
      // { name: 'Study in South Korea', path: '/study-abroad/south-korea' },
      // { name: 'Study In New Zealand', path: '/study-abroad/new-zealand' },
      // { name: 'Study In Australia', path: '/study-abroad/australia' },
      // { name: 'Study In Canada', path: '/study-abroad/canada' },
      // { name: 'Study In UK', path: '/study-abroad/uk' },
      // { name: 'Study in Malta', path: '/study-abroad/malta' },
      // { name: 'Study in USA', path: '/study-abroad/usa' },
      // { name: 'Study in Denmark', path: '/study-abroad/denmark' },
    ],
  },
  {
    name: 'Our Branches',
    children: [
      { name: 'Dhaka Office', path: '/dhaka-office' },
      // { name: 'Cumilla Office', path: '/cumilla-office' },
    ],
  },
  { name: 'Blog', path: '/blog' },
  {
    name: 'About Us',
    path: '/about-us',
    children: [
      { name: 'Business Profile', path: '/business-profile' },
    ],
  },
]
