import { useEffect, useRef, useState } from 'react'
import { AtSign, MessageCircle, Phone, User } from 'lucide-react'
import { useLanguage } from '../i18n/language.js'
import SlideTitle from './SlideTitle.jsx'

const emptyForm = { name: '', email: '', phone: '', message: '' }

// Проверяет поля и возвращает названия ошибок. Сами тексты — в src/i18n
function validate(form) {
  const errors = {}

  if (form.name.trim() === '') {
    errors.name = 'nameEmpty'
  }

  if (form.email.trim() === '') {
    errors.email = 'emailEmpty'
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
    errors.email = 'emailWrong'
  }

  const digits = form.phone.replace(/\D/g, '')
  if (form.phone.trim() === '') {
    errors.phone = 'phoneEmpty'
  } else if (!/^\+?[\d\s()-]+$/.test(form.phone) || digits.length < 9 || digits.length > 12) {
    errors.phone = 'phoneWrong'
  }

  if (form.message.trim().length < 10) {
    errors.message = 'messageShort'
  }

  return errors
}

function ContactForm() {
  const { text } = useLanguage()
  const labels = text.form
  const [form, setForm] = useState(emptyForm)
  const [errors, setErrors] = useState({})
  const [sent, setSent] = useState(false)
  const formRef = useRef(null)
  const successRef = useRef(null)

  // Когда форма заполнена верно, переводим фокус на сообщение
  useEffect(() => {
    if (sent) successRef.current.focus()
  }, [sent])

  function handleChange(event) {
    setForm({ ...form, [event.target.name]: event.target.value })
  }

  function handleSubmit(event) {
    event.preventDefault()
    const newErrors = validate(form)
    setErrors(newErrors)

    const firstError = Object.keys(newErrors)[0]
    if (firstError) {
      // Фокус на первое поле с ошибкой, чтобы сразу его исправить
      formRef.current.elements[firstError].focus()
    } else {
      // Сайт учебный: вопрос никуда не отправляется, и сообщение говорит об этом
      setSent(true)
      setForm(emptyForm)
    }
  }

  if (sent) {
    return (
      <div className="form-success" role="status">
        <h3 tabIndex="-1" ref={successRef}>{labels.sentTitle}</h3>
        <p>{labels.sentText}</p>
        <button type="button" className="button-blue" onClick={() => setSent(false)}>
          <SlideTitle>{labels.again}</SlideTitle>
        </button>
      </div>
    )
  }

  return (
    <form className="form" ref={formRef} onSubmit={handleSubmit} noValidate>
      <label>
        {labels.name}
        <span className="field">
          <User size={20} aria-hidden="true" />
          <input name="name" value={form.name} onChange={handleChange} aria-invalid={Boolean(errors.name)} aria-describedby={errors.name ? 'name-error' : undefined} />
        </span>
        {errors.name && <span className="error" id="name-error">{labels.errors[errors.name]}</span>}
      </label>

      <label>
        {labels.email}
        <span className="field">
          <AtSign size={20} aria-hidden="true" />
          <input name="email" type="email" value={form.email} onChange={handleChange} aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? 'email-error' : undefined} />
        </span>
        {errors.email && <span className="error" id="email-error">{labels.errors[errors.email]}</span>}
      </label>

      <label>
        {labels.phone}
        <span className="field">
          <Phone size={20} aria-hidden="true" />
          <input name="phone" type="tel" value={form.phone} onChange={handleChange} placeholder="+996 555 12 34 56" aria-invalid={Boolean(errors.phone)} aria-describedby={errors.phone ? 'phone-error' : undefined} />
        </span>
        {errors.phone && <span className="error" id="phone-error">{labels.errors[errors.phone]}</span>}
      </label>

      <label>
        {labels.message}
        <span className="field">
          <MessageCircle size={20} aria-hidden="true" />
          <textarea name="message" rows="5" value={form.message} onChange={handleChange} aria-invalid={Boolean(errors.message)} aria-describedby={errors.message ? 'message-error' : undefined} />
        </span>
        {errors.message && <span className="error" id="message-error">{labels.errors[errors.message]}</span>}
      </label>

      <button type="submit" className="button-blue">
        <SlideTitle>{labels.submit}</SlideTitle>
      </button>
    </form>
  )
}

export default ContactForm
