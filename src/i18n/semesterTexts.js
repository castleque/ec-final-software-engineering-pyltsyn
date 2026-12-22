// Описание и итог каждого семестра для страницы «Учебный план».
// Внутри направления четыре семестра по порядку. Тексты пересказывают предметы семестра.
// У программной инженерии они лежат в semesters.js
export const semesterTexts = {
  ru: {
    'cyber-security': [
      { goal: 'Узнаёте, как устроены сети и системы, которые предстоит защищать.', result: 'уверенная работа с сетями, Linux и шифрованием.' },
      { goal: 'Учитесь закрывать сети и сайты от взломщиков.', result: 'аудит сети, сделанный в команде.' },
      { goal: 'Ищете уязвимости, замечаете атаки и разбираете взломы.', result: 'опыт и атаки, и защиты в учебной лаборатории.' },
      { goal: 'Работаете в компании и готовите дипломный проект.', result: 'дипломный проект и подготовка к сертификации.' },
    ],
    management: [
      { goal: 'Учитесь ставить цели, считать деньги и говорить по делу.', result: 'основы управления, бюджета и делового общения.' },
      { goal: 'Ведёте проект от идеи до первых клиентов.', result: 'запуск своего продукта в команде.' },
      { goal: 'Разбираетесь, как компания работает каждый день.', result: 'умение собрать команду, наладить работу и договориться.' },
      { goal: 'Работаете в компании и готовите дипломный проект.', result: 'дипломный проект, портфолио и опыт работы.' },
    ],
    design: [
      { goal: 'Учитесь работать с цветом, шрифтами и композицией.', result: 'первые макеты в Figma.' },
      { goal: 'Изучаете людей и проектируете удобные интерфейсы.', result: 'дизайн мобильного приложения, сделанный в команде.' },
      { goal: 'Создаёте характер бренда и оживляете его движением.', result: 'айдентика, анимация и дизайн сайта.' },
      { goal: 'Работаете в компании и готовите дипломный проект.', result: 'дипломный проект и портфолио.' },
    ],
    marketing: [
      { goal: 'Учитесь понимать клиента и писать для него.', result: 'первые тексты и страница бренда в соцсетях.' },
      { goal: 'Запускаете рекламу и проверяете её по цифрам.', result: 'кампания бренда, сделанная в команде.' },
      { goal: 'Разбираетесь, почему люди выбирают один бренд, а не другой.', result: 'умение выделить бренд и спланировать рекламу.' },
      { goal: 'Работаете в компании и готовите дипломный проект.', result: 'дипломный проект и портфолио кампаний.' },
    ],
  },
  ky: {
    'cyber-security': [
      { goal: 'Коргой турган тармактар менен системалар кандай түзүлгөнүн билесиз.', result: 'тармактар, Linux жана шифрлөө менен ишенимдүү иштөө.' },
      { goal: 'Тармактарды жана сайттарды бузукулардан коргоону үйрөнөсүз.', result: 'командада жасалган тармактын аудити.' },
      { goal: 'Алсыз жерлерди издеп, чабуулдарды байкап, бузууларды талдайсыз.', result: 'окуу лабораториясында чабуул жана коргонуу тажрыйбасы.' },
      { goal: 'Компанияда иштеп, дипломдук долбоор даярдайсыз.', result: 'дипломдук долбоор жана сертификацияга даярдык.' },
    ],
    management: [
      { goal: 'Максат коюуну, акча эсептөөнү жана так сүйлөөнү үйрөнөсүз.', result: 'башкаруунун, бюджеттин жана ишкердик баарлашуунун негиздери.' },
      { goal: 'Долбоорду идеядан биринчи кардарларга чейин алып барасыз.', result: 'командада өз продуктуңузду чыгаруу.' },
      { goal: 'Компания күн сайын кандай иштээрин түшүнөсүз.', result: 'команда түзүү, ишти жолго коюу жана макулдашуу жөндөмү.' },
      { goal: 'Компанияда иштеп, дипломдук долбоор даярдайсыз.', result: 'дипломдук долбоор, портфолио жана иш тажрыйбасы.' },
    ],
    design: [
      { goal: 'Түс, шрифт жана композиция менен иштөөнү үйрөнөсүз.', result: 'Figma программасындагы биринчи макеттер.' },
      { goal: 'Адамдарды изилдеп, ыңгайлуу интерфейстерди түзөсүз.', result: 'командада жасалган мобилдик тиркеменин дизайны.' },
      { goal: 'Бренддин мүнөзүн түзүп, аны кыймыл менен жандандырасыз.', result: 'айдентика, анимация жана сайттын дизайны.' },
      { goal: 'Компанияда иштеп, дипломдук долбоор даярдайсыз.', result: 'дипломдук долбоор жана портфолио.' },
    ],
    marketing: [
      { goal: 'Кардарды түшүнүүнү жана ага жазууну үйрөнөсүз.', result: 'биринчи тексттер жана бренддин социалдык тармактагы барагы.' },
      { goal: 'Жарнаманы ишке киргизип, аны сандар менен текшересиз.', result: 'командада жасалган бренд кампаниясы.' },
      { goal: 'Адамдар эмне үчүн бир брендди тандаарын түшүнөсүз.', result: 'брендди өзгөчөлөө жана жарнаманы пландоо жөндөмү.' },
      { goal: 'Компанияда иштеп, дипломдук долбоор даярдайсыз.', result: 'дипломдук долбоор жана кампаниялардын портфолиосу.' },
    ],
  },
  en: {
    'cyber-security': [
      { goal: 'You learn how the networks and systems you will protect work.', result: 'confident work with networks, Linux and encryption.' },
      { goal: 'You learn to protect networks and websites from attackers.', result: 'a network audit done in a team.' },
      { goal: 'You look for vulnerabilities, notice attacks and study break-ins.', result: 'attack and defense experience in a training lab.' },
      { goal: 'You work in a company and prepare your diploma project.', result: 'a diploma project and certification preparation.' },
    ],
    management: [
      { goal: 'You learn to set goals, count money and speak to the point.', result: 'the basics of management, budgets and business communication.' },
      { goal: 'You lead a project from an idea to the first customers.', result: 'your own product launched in a team.' },
      { goal: 'You learn how a company works every day.', result: 'the skills to build a team, organize work and negotiate.' },
      { goal: 'You work in a company and prepare your diploma project.', result: 'a diploma project, a portfolio and work experience.' },
    ],
    design: [
      { goal: 'You learn to work with color, type and composition.', result: 'your first layouts in Figma.' },
      { goal: 'You study people and design convenient interfaces.', result: 'a mobile app design made in a team.' },
      { goal: 'You create a brand’s character and bring it to life with motion.', result: 'a brand identity, animation and a website design.' },
      { goal: 'You work in a company and prepare your diploma project.', result: 'a diploma project and a portfolio.' },
    ],
    marketing: [
      { goal: 'You learn to understand customers and write for them.', result: 'your first texts and a brand page on social media.' },
      { goal: 'You launch ads and check them with numbers.', result: 'a brand campaign made in a team.' },
      { goal: 'You learn why people choose one brand over another.', result: 'the skills to make a brand stand out and plan advertising.' },
      { goal: 'You work in a company and prepare your diploma project.', result: 'a diploma project and a campaign portfolio.' },
    ],
  },
}
