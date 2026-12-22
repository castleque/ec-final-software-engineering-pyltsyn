import ContactForm from '../components/ContactForm.jsx'
import FaqItem from '../components/FaqItem.jsx'
import { useLanguage } from '../i18n/language.js'

function Contacts() {
  const { text } = useLanguage()
  const { contacts } = text

  return (
    <>
      <title>{`${contacts.title} | ${text.college}`}</title>
      <h1>{contacts.title}</h1>

      <div className="contacts">
        <section className="card">
          {/* Источник: college.edu.kg */}
          <h2>{contacts.findUs}</h2>
          <p>{contacts.address}</p>
          <p>{contacts.hours}</p>
          <p>
            {contacts.phone}: <a href="tel:+996226142222">+996 226 14 22 22</a>
          </p>
          <p>
            {contacts.admission}: <a href="tel:+996501990550">0501 990 550</a>,{' '}
            <a href="tel:+996755990550">0755 990 550</a>
          </p>
          <p>
            Email: <a href="mailto:info@college.edu.kg">info@college.edu.kg</a>
          </p>
          <p>
            Instagram:{' '}
            <a href="https://www.instagram.com/engineering.college.la">@engineering.college.la</a>
          </p>
          <iframe
            className="map"
            title={contacts.map}
            src="https://www.google.com/maps?q=Бишкек,+улица+Сухэ-Батора,+23&output=embed"
            loading="lazy"
          ></iframe>
        </section>

        <section className="card">
          <h2>{contacts.ask}</h2>
          <ContactForm />
        </section>
      </div>

      <section className="section">
        <h2>{contacts.faqTitle}</h2>
        <div className="faq">
          {text.faq.map((item) => (
            <FaqItem key={item.id} question={item.question} answer={item.answer} />
          ))}
        </div>
      </section>
    </>
  )
}

export default Contacts
