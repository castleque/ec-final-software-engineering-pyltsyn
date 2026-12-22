import TextLink from './TextLink.jsx'

// Четыре шага поступления: что сделать и что для этого нужно
function AdmissionSteps({ steps, applyText, askText, askShort }) {
  return (
    <>
      <ol className="admission-steps">
        {steps.map((step) => (
          <li key={step.id} className="admission-step">
            <span className="admission-step-number">{step.id}</span>
            <h3>{step.title}</h3>
            <p>{step.text}</p>
            <ul>
              {step.details.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </li>
        ))}
      </ol>

      <div className="admission-actions">
        <a className="button-blue" href="https://college.edu.kg/admissions">
          {applyText}
        </a>
        {/* На телефоне текст короче, чтобы обе кнопки встали в одну строку */}
        <TextLink to="/contacts">
          <span className="ask-full">{askText}</span>
          <span className="ask-short">{askShort}</span>
        </TextLink>
      </div>
    </>
  )
}

export default AdmissionSteps
