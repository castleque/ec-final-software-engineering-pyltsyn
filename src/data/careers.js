// Кем работают выпускники. Список: college.edu.kg/academics/software-engineering,
// пояснения — своими словами
export const professions = [
  { id: 1, title: 'Front-end разработчик', text: 'Делает то, что видно на экране: страницы, кнопки, формы. Следит, чтобы сайт был удобен и на телефоне.' },
  { id: 2, title: 'Back-end разработчик', text: 'Пишет серверную часть: она хранит данные, проверяет их и отдаёт сайту.' },
  { id: 3, title: 'Full-stack разработчик', text: 'Делает и видимую часть сайта, и серверную. Может собрать сервис сам от начала до конца.' },
  { id: 4, title: 'DevOps-инженер', text: 'Настраивает серверы, чтобы новые версии программы запускались сами.' },
  { id: 5, title: 'QA-инженер', text: 'Проверяет программу и находит ошибки раньше пользователей.' },
  { id: 6, title: 'Mobile-разработчик', text: 'Создаёт приложения для телефонов: от экрана входа до уведомлений.' },
  { id: 7, title: 'UI/UX-дизайнер', text: 'Продумывает, как выглядит продукт и удобно ли им пользоваться.' },
]

// Номер профессии → рисунок из components/Scene.jsx
export const professionScenes = {
  1: 'front',
  2: 'back',
  3: 'full',
  4: 'devops',
  5: 'qa',
  6: 'mobile',
  7: 'design',
}

// Источник: college.edu.kg (о колледже, проектное обучение, стажировки), коротко своими словами
export const benefits = [
  {
    id: 'students',
    title: 'Студентам',
    items: [
      { title: 'Реальные задачи', text: 'Проект каждый семестр — по кейсу компании, а не по учебнику.' },
      { title: 'Ментор из индустрии', text: 'Специалист компании разбирает проект и подсказывает, как делают на работе.' },
      { title: 'Первая работа', text: 'Стажировка у партнёра, а для лучших — предложение остаться.' },
    ],
  },
  {
    id: 'companies',
    title: 'Компаниям',
    items: [
      { title: 'Свежие решения', text: 'Команда студентов работает над задачей компании. Лучшие решения внедряют.' },
      { title: 'Знакомство до найма', text: 'Менторы видят студентов в деле: как они думают и работают в команде.' },
      { title: 'Готовые сотрудники', text: 'После стажировки человек уже знает компанию и её задачи.' },
    ],
  },
]

// Источник: college.edu.kg/affiliations
export const partners = [
  { id: 1, name: 'EPAM', logo: '/partners/epam.png' },
  { id: 2, name: 'KRJC', logo: '/partners/krjc.png' },
  { id: 3, name: 'Парк высоких технологий', logo: '/partners/hitech.png' },
  { id: 4, name: 'Beeline', logo: '/partners/beeline.png' },
  { id: 5, name: 'Bakai Bank', logo: '/partners/bakai.png' },
  { id: 6, name: 'Demir Bank', logo: '/partners/demir.png' },
  { id: 7, name: 'Кыргыз Шоколад', logo: '/partners/shokolad.png' },
  { id: 8, name: 'APRD', logo: '/partners/aprd.png' },
  { id: 9, name: 'Strategeast', logo: '/partners/strategeast.png' },
  { id: 10, name: 'CAYU', logo: '/partners/cayu.png' },
  { id: 11, name: 'УТРК', logo: '/partners/utrk.png' },
]

// Источник: college.edu.kg/student-life/internships
export const internshipFacts = [
  { id: 1, title: '2 курс', text: 'С этого времени можно проходить стажировку.' },
  { id: 2, title: '1–3 месяца', text: 'Столько длится практика в компании-партнёре.' },
  { id: 3, title: 'Офис или гибрид', text: 'Формат зависит от компании и её команды.' },
]

// Позиции с сайта колледжа, осень 2026
export const internshipExamples = [
  { id: 1, title: 'Стажёр QA-инженер', text: 'EPAM, офис в Бишкеке, 3 месяца' },
  { id: 2, title: 'Стажёр-аналитик данных', text: 'Demir Bank, офис, 3 месяца' },
  { id: 3, title: 'Стажёр по маркетингу', text: 'Beeline, гибрид, 2 месяца' },
]

export const internshipSteps = [
  { id: 1, title: 'Подготовка', text: 'Карьерный центр помогает с резюме, портфолио и собеседованием.' },
  { id: 2, title: 'Стажировка', text: 'Работаете в команде партнёра над реальными задачами с ментором.' },
  { id: 3, title: 'Оффер', text: 'Лучшие стажёры получают предложение о работе ещё до выпуска.' },
]
