import { pagesEn } from './pages.en.js'

// Английские тексты остальных страниц: технологии, преподаватели, проекты,
// новости, тест и страницы направлений. Ключ — id записи из src/data
export const catalogEn = {
  technologiesPage: {
    title: 'Technologies',
    lead: 'Languages and tools you study in the program, and what each one is for.',
  },
  technologies: {
    java: { purpose: 'The first language: students learn algorithms and problem solving with it.' },
    git: { purpose: 'Keeps the history of your code and helps you work on it together.' },
    html: { purpose: 'Sets the structure of a page: headings, text, links, forms.' },
    css: { purpose: 'Controls the look: colors, spacing, the view on a phone.' },
    javascript: { purpose: 'Brings a page to life: handles clicks and changes the content.' },
    react: { purpose: 'Builds a website from components. This site is made with it too.' },
    sql: { purpose: 'A database query language: find, add and change records.' },
    docker: { purpose: 'Packs a program so that it runs the same way on any server.' },
  },
  teachersPage: {
    title: 'Teachers',
    lead: 'Who teaches first-year Software Engineering students.',
  },
  teachers: {
    1: { name: 'Eldar Ulanov', initials: 'EU', about: 'Teaches how to build websites: layout, JavaScript and React.' },
    2: { name: 'Nurlan Shaidullaev', initials: 'NS', subjects: ['Programming (Java)'], about: 'General Director of the college. Teaches the basics of Java programming.' },
    3: { name: 'Diana Zhumataeva', initials: 'DZ', subjects: ['Professional mathematics', 'AI Tools'], about: 'Mathematics for programmers and working with AI tools.' },
    4: { name: 'D. Aibek uulu', initials: 'DA', subjects: ['Computer networks', 'Operating systems'], about: 'Explains how networks and operating systems work.' },
    5: { name: 'Z. Uysal', initials: 'ZU', subjects: ['English'], about: 'English, including English for work in IT.' },
    6: { name: 'J. Biigeldieva', initials: 'JB', subjects: ['English', 'Advisory hour'], about: 'Teaches English and leads the group’s advisory hour.' },
    7: { name: 'J. Tentiev', initials: 'JT', subjects: ['English'], about: 'English, including English for work in IT.' },
    8: { name: 'K. Yuldasheva', initials: 'KY', subjects: ['Russian'], about: 'Russian language and speech skills.' },
    9: { name: 'Ainura Musaeva', initials: 'AM', subjects: ['Kyrgyz'], about: 'Kyrgyz language.' },
    10: { name: 'Akylai Kydykova', initials: 'AK', about: 'Helps students with their studies and plans for the future.' },
    11: { name: 'B. Abdyldaev', initials: 'BA', subjects: ['Physical education'], about: 'Physical education.' },
  },
  projectsPage: {
    title: 'Student projects',
    lead: 'Every semester there is a team project with a task from a partner company. By graduation a student has 4 projects in their portfolio.',
  },
  projectCategories: { Все: 'All', Мобильное: 'Mobile', Веб: 'Web', Кибербезопасность: 'Cyber security' },
  projects: {
    1: { author: 'E|C student team', text: 'An app for finding kindergartens. 1,200 users.' },
    2: { author: 'E|C student team', text: 'A part-time job service for students. 1,000 users.' },
    3: { author: 'E|C student team', text: 'A school network audit: 12 vulnerabilities fixed.' },
    4: { title: 'LMS for a school', author: 'First-year SE students', text: 'A second-semester study project: React, databases and SQL.' },
  },
  newsPage: {
    menuTitle: 'News',
    title: 'News and events',
    back: '← All news',
    source: 'Read on the college website',
  },
  news: {
    1: {
      date: 'November 4, 2026',
      category: 'Achievements',
      title: 'College students reach the ICPC NERC final',
      short: 'Team EC_CompetitivePromptEngineers took 12th place out of 50 at ICPC Kyrgyzstan 2026.',
      text: [
        'The ICPC Kyrgyzstan Regional Contest 2026 took place on October 31 – November 1, 2026. The college entered three teams.',
        'Team EC_CompetitivePromptEngineers, made up of Software Engineering students Aitmyrza Dastanbekov, Daniiar Abdyldabekov and Artur Kambarov, solved four problems and took 12th place out of 50 teams. The participants are 16–18 years old.',
        'This result earned them a place in the Northern Eurasia Finals (NERC); one of its sites is in Almaty. It is the first time the college’s students have gone beyond the national stage.',
      ],
    },
    2: {
      date: 'November 30',
      category: 'Contests',
      title: 'National mathematics contest for grades 8–\u20609',
      short: 'The first round is online. Winners receive a laptop, a smartphone and headphones.',
      text: [
        'The college is holding a national mathematics contest for students in grades 8–9. The first round is online, on November 30.',
        'Prizes: a laptop for 1st place, a smartphone for 2nd place and headphones for 3rd place. Teachers who prepared the winners receive cash rewards.',
      ],
    },
    3: {
      date: 'October 18',
      category: 'Events',
      title: 'Hack E|C hackathon: EdTech',
      short: 'A team hackathon with tasks from partner companies: a prototype in one weekend.',
      text: [
        'A hackathon on the college campus. Partners set real tasks, and teams of 3–5 people build prototypes with the help of mentors.',
        'At the end the teams present their solutions to a jury. The best ones receive prizes and a chance to get an internship.',
      ],
    },
    4: {
      date: 'October 8',
      category: 'Events',
      title: 'DevClub: “Git for teamwork” meetup',
      short: 'A meeting of the college developer club. No experience needed, just bring a laptop.',
      text: [
        'DevClub is the college’s developer community for students of all years. The club meets every week, and participation is free.',
        'The meetings include meetups with guests from Bishkek IT companies, code reviews and work on pet projects with a mentor.',
      ],
    },
  },
  quiz: {
    menuTitle: 'Quiz',
    title: 'Is programming right for you?',
    lead: 'Seven short questions. Choose the answer that sounds most like you.',
    step: (number, total) => `Question ${number} of ${total}`,
    result: (score, max) => `Result: ${score} out of ${max}`,
    apply: 'How to apply',
    again: 'Try again',
    questions: [
      {
        id: 1,
        text: 'Something has stopped working. What do you do?',
        answers: [
          { text: 'I look for the cause until I find it', points: 2 },
          { text: 'I try a couple of ways, then ask for help', points: 1 },
          { text: 'I give it straight to someone who knows', points: 0 },
        ],
      },
      {
        id: 2,
        text: 'How do you feel about logic problems and puzzles?',
        answers: [
          { text: 'I love them and can spend hours on them', points: 2 },
          { text: 'Sometimes they are interesting', points: 1 },
          { text: 'They are boring', points: 0 },
        ],
      },
      {
        id: 3,
        text: 'Would you like to make your own app, website or game?',
        answers: [
          { text: 'Yes, I already have ideas', points: 2 },
          { text: 'It would be interesting to try', points: 1 },
          { text: 'Not really', points: 0 },
        ],
      },
      {
        id: 4,
        text: 'How is your English?',
        answers: [
          { text: 'I read and watch things in English', points: 2 },
          { text: 'I understand simple texts', points: 1 },
          { text: 'I try to avoid it', points: 0 },
        ],
      },
      {
        id: 5,
        text: 'You need to figure out a new program. What do you do?',
        answers: [
          { text: 'I click everything and work it out myself', points: 2 },
          { text: 'I watch a video tutorial', points: 1 },
          { text: 'I wait until someone shows me', points: 0 },
        ],
      },
      {
        id: 6,
        text: 'Do you like working in a team on a shared task?',
        answers: [
          { text: 'Yes, we do better together', points: 2 },
          { text: 'It is fine if the team is good', points: 1 },
          { text: 'I prefer to do everything alone', points: 0 },
        ],
      },
      {
        id: 7,
        text: 'Are you ready to learn every day, as technologies keep changing?',
        answers: [
          { text: 'Yes, I like learning new things', points: 2 },
          { text: 'If I need it for work', points: 1 },
          { text: 'I want to learn once and be done', points: 0 },
        ],
      },
    ],
    results: [
      { min: 10, title: 'This is the place for you!', text: 'You like figuring things out and creating something new. Software Engineering is your program.' },
      { min: 5, title: 'Worth a try', text: 'You are interested in technology. The first semester will show how much you like it.' },
      { min: 0, title: 'Maybe another program?', text: 'It looks like programming is not your thing yet. Take a look at the other college programs.' },
    ],
  },
  programPage: {
    back: 'All programs',
    facts: ['70% practice', 'Full-time, Bishkek', 'State-recognized diploma'],
    features: 'What you will learn',
    careers: 'Career options',
  },
  programDetails: {
    'software-engineering': {
      lead: 'Design, build, test and maintain real software systems together with a team, with reviews from working professionals.',
      features: [
        { title: 'Systems thinking', text: 'You break a complex problem into parts and put together a working solution.' },
        { title: 'Team development', text: 'Git, code review, methodologies and project management, just like in the industry.' },
        { title: 'Real products', text: 'Graduates are ready to create digital solutions in a fast-changing environment.' },
      ],
      semesters: pagesEn.semesters.map((semester) => ({
        ...semester,
        subjects: semester.subjects.map((subject) => subject.name),
      })),
      careers: pagesEn.professions.map((profession) => profession.title),
    },
    'cyber-security': {
      lead: 'Protect systems and data: ethical hacking, network security, cryptography and risk management based on real cases.',
      features: [
        { title: 'Thinking like an attacker', text: 'You learn to find vulnerabilities before an attacker does.' },
        { title: 'Lab practice', text: 'Penetration testing, SOC monitoring and incident investigation in a safe environment.' },
        { title: 'Industry standards', text: 'You work with the same protocols and checklists as the industry.' },
      ],
      semesters: [
        { id: 1, title: 'Basics', subjects: ['Networks and protocols', 'Linux and the command line', 'Basics of cryptography', 'English for IT'] },
        { id: 2, title: 'System protection', subjects: ['Network security', 'Web application security', 'Risk management', 'Project: network audit'] },
        { id: 3, title: 'Attack and defense', subjects: ['Ethical hacking', 'SOC and monitoring', 'Incident response', 'Forensics'] },
        { id: 4, title: 'Industry', subjects: ['Internship at a partner company', 'Diploma project', 'Certification preparation', 'Demo Day'] },
      ],
      careers: ['Pentester', 'SOC analyst', 'Network security engineer', 'Security consultant', 'Forensics specialist', 'DevSecOps engineer'],
    },
    management: {
      lead: 'Manage teams, projects and business processes: leadership, communication and analysis of results in practice.',
      features: [
        { title: 'Leadership', text: 'You lead a team from setting the task to the result.' },
        { title: 'Project work', text: 'Agile, Scrum and real projects with deadlines and a budget.' },
        { title: 'Business communication', text: 'Negotiations, presentations and work with stakeholders.' },
      ],
      semesters: [
        { id: 1, title: 'Basics', subjects: ['Basics of management', 'Financial literacy', 'Business communication', 'English for business'] },
        { id: 2, title: 'Projects', subjects: ['Project management', 'Agile and Scrum', 'Data analytics', 'Project: product launch'] },
        { id: 3, title: 'Operations', subjects: ['Operations management', 'HR and team building', 'Marketing for managers', 'Negotiations'] },
        { id: 4, title: 'Industry', subjects: ['Internship at a partner company', 'Diploma project', 'Portfolio and interviews', 'Demo Day'] },
      ],
      careers: ['Project manager', 'Operations manager', 'Team Lead', 'Business Development', 'Entrepreneur', 'Product manager'],
    },
    design: {
      lead: 'Graphic and digital design, branding and UX/UI: create human-centered products.',
      features: [
        { title: 'Design thinking', text: 'You study the user before drawing a solution.' },
        { title: 'UX/UI practice', text: 'Prototyping, testing and work in Figma, as in a product team.' },
        { title: 'A portfolio from the first year', text: 'Every project adds to the portfolio you show employers.' },
      ],
      semesters: [
        { id: 1, title: 'Basics', subjects: ['Basics of composition and color', 'Typography', 'Figma', 'English for design'] },
        { id: 2, title: 'UX/UI', subjects: ['User research', 'Prototyping', 'UI systems', 'Project: mobile app'] },
        { id: 3, title: 'Brand and motion', subjects: ['Branding and identity', 'Motion design', 'Design systems', 'Web design'] },
        { id: 4, title: 'Industry', subjects: ['Internship at a partner company', 'Diploma project', 'Portfolio review', 'Demo Day'] },
      ],
      careers: ['UI/UX designer', 'Product designer', 'Brand designer', 'Motion designer', 'Art director'],
    },
    marketing: {
      lead: 'Digital marketing, social media, brand building and consumer behavior: turn ideas into results.',
      features: [
        { title: 'Storytelling', text: 'You turn a brand idea into content that works.' },
        { title: 'Performance thinking', text: 'You launch campaigns and measure the result in numbers.' },
        { title: 'Real brands', text: 'You work on campaigns for the college’s partners.' },
      ],
      semesters: [
        { id: 1, title: 'Basics', subjects: ['Basics of marketing', 'Copywriting', 'SMM', 'English for marketing'] },
        { id: 2, title: 'Digital marketing', subjects: ['Performance advertising', 'SEO and content marketing', 'Data analytics', 'Project: brand campaign'] },
        { id: 3, title: 'Brand', subjects: ['Branding and positioning', 'Consumer behavior', 'Media planning', 'Email marketing'] },
        { id: 4, title: 'Industry', subjects: ['Internship at a partner company', 'Diploma project', 'Campaign portfolio', 'Demo Day'] },
      ],
      careers: ['SMM manager', 'Performance marketer', 'Brand manager', 'Content marketer', 'Marketing analyst'],
    },
  },
}
