import TeacherCard from '../components/TeacherCard.jsx'
import { teachers } from '../data/teachers.js'
import { useLanguage } from '../i18n/language.js'

function Teachers() {
  const { text } = useLanguage()
  const { teachersPage } = text

  // Перевод заменяет только те поля, которые в нём есть
  const translated = teachers.map((teacher) => ({ ...teacher, ...text.teachers[teacher.id] }))

  return (
    <>
      <title>{`${teachersPage.title} | ${text.college}`}</title>
      <h1>{teachersPage.title}</h1>
      <p className="lead">{teachersPage.lead}</p>
      <div className="cards">
        {translated.map((teacher) => (
          <TeacherCard
            key={teacher.id}
            name={teacher.name}
            initials={teacher.initials}
            photo={teacher.photo}
            subjects={teacher.subjects}
            about={teacher.about}
          />
        ))}
      </div>
    </>
  )
}

export default Teachers
