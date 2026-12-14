import { useEffect, useRef, useState } from 'react'
import { QUESTIONS, recommendationFor } from './launchPlan'

const REVIEW_STEP = QUESTIONS.length
const RESULT_STEP = REVIEW_STEP + 1
const number = (value) => String(value).padStart(2, '0')

function Recommendation({ plan, headingRef, onReview, onRestart }) {
  return (
    <div className="plan-panel plan-result">
      <h3 ref={headingRef} tabIndex={-1} className="plan-card-title">{plan.title}</h3>
      <p>{plan.description}</p>
      <p>{plan.personalization}</p>
      <h4 className="plan-deliverables-heading">Recommended deliverables</h4>
      <ol className="plan-deliverables">
        {plan.deliverables.map((deliverable) => <li key={deliverable}>{deliverable}</li>)}
      </ol>
      <div className="plan-service">
        <p><strong>{plan.service}</strong></p>
        <p>{plan.timeline}</p>
      </div>
      <p>You’ve identified what your business needs. Let’s talk about your project, refine the plan, and figure out how we can work together.</p>
      <a href="#contact" className="plan-button plan-contact">LET’S GET THIS STARTED →</a>
      <div className="plan-result-actions">
        <button type="button" onClick={onReview}>Review answers</button>
        <button type="button" onClick={onRestart}>Start over</button>
      </div>
    </div>
  )
}

export default function LaunchPlanSection() {
  const [answers, setAnswers] = useState({})
  const [step, setStep] = useState(0)
  const [editing, setEditing] = useState(false)
  const sectionRef = useRef(null)
  const headingRef = useRef(null)
  const hasNavigated = useRef(false)

  const question = QUESTIONS[step]
  const selected = answers[question?.key] ?? []
  const answered = QUESTIONS.filter(({ key }) => answers[key]?.length).length
  const plan = step === RESULT_STEP ? recommendationFor(answers) : null

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.intersectionRatio >= 0.15) entry.target.setAttribute('data-in', '')
        else if (!entry.isIntersecting) entry.target.removeAttribute('data-in')
      }
    }, { threshold: [0, 0.15] })

    for (const item of sectionRef.current.querySelectorAll('[data-reveal]')) observer.observe(item)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!hasNavigated.current) return
    const heading = headingRef.current
    heading?.focus({ preventScroll: true })
    heading?.scrollIntoView({ block: 'nearest' })
  }, [step])

  const goTo = (nextStep, edit = false) => {
    hasNavigated.current = true
    setEditing(edit)
    setStep(nextStep)
  }

  const selectAnswer = (value, checked) => {
    setAnswers((current) => {
      if (!question.multiple) return { ...current, [question.key]: [value] }
      const previous = current[question.key] ?? []
      const next = checked ? [...previous, value] : previous.filter((answer) => answer !== value)
      return { ...current, [question.key]: next }
    })
  }

  const restart = () => {
    setAnswers({})
    goTo(0)
  }

  return (
    <section ref={sectionRef} id="plan" aria-labelledby="plan-heading" className="plan relative w-full">
      <div className="plan-grid">
        <div>
          <header data-reveal="" className="plan-intro">
            <h2 id="plan-heading">What’s Holding Your Business Back<span>?</span></h2>
            <p>Answer 4 quick questions and find out what kind of support your business needs. Let’s get things moving.</p>
          </header>

          {question && (
            <form key={question.key} className="plan-panel plan-interaction" onSubmit={(event) => {
              event.preventDefault()
              if (selected.length) goTo(editing ? REVIEW_STEP : step + 1)
            }}>
              <p className="plan-counter" id="plan-counter">{number(step + 1)} of {number(QUESTIONS.length)}</p>
              <h3 id="plan-question" ref={headingRef} tabIndex={-1} aria-describedby="plan-counter">{question.title}</h3>
              <p id="plan-instruction" className="plan-instruction">
                {question.key === 'support' ? 'Choose one or more types of support.' : question.multiple ? 'Select all that apply.' : 'Select one answer.'}
              </p>
              <fieldset className="plan-options" aria-labelledby="plan-question" aria-describedby="plan-instruction">
                {question.options.map(([value, label]) => (
                  <label key={value} className="plan-option">
                    <input
                      type={question.multiple ? 'checkbox' : 'radio'}
                      name={`plan-${question.key}`}
                      value={value}
                      checked={selected.includes(value)}
                      onChange={(event) => selectAnswer(value, event.target.checked)}
                    />
                    {label}
                  </label>
                ))}
              </fieldset>
              <div className="plan-actions">
                {(step > 0 || editing) && (
                  <button className="plan-button plan-button-secondary" type="button" onClick={() => goTo(editing ? REVIEW_STEP : step - 1)}>
                    {editing ? 'Back to review' : 'Back'}
                  </button>
                )}
                <button className="plan-button" type="submit" disabled={!selected.length}>
                  {editing ? 'Save answer' : step === REVIEW_STEP - 1 ? 'Review answers' : 'Continue'}
                </button>
              </div>
            </form>
          )}

          {step === REVIEW_STEP && (
            <div className="plan-panel plan-interaction">
              <h3 ref={headingRef} tabIndex={-1}>Review your answers</h3>
              <dl className="plan-review">
                {QUESTIONS.map(({ key, title, options }, index) => {
                  const labels = options.filter(([value]) => answers[key]?.includes(value)).map(([, label]) => label)
                  return (
                    <div key={key} className="plan-review-row">
                      <dt>{title}</dt>
                      <dd>
                        <span>{labels.join(' · ') || 'Choose an answer'}</span>
                        <button type="button" onClick={() => goTo(index, true)} aria-label={`Edit answer to question ${index + 1}, ${title}`}>
                          Edit
                        </button>
                      </dd>
                    </div>
                  )
                })}
              </dl>
              <div className="plan-actions">
                <button className="plan-button plan-button-secondary" type="button" onClick={() => goTo(REVIEW_STEP - 1)}>Back</button>
                <button className="plan-button" type="button" disabled={answered !== QUESTIONS.length} onClick={() => goTo(RESULT_STEP)}>
                  Show my recommendation
                </button>
              </div>
            </div>
          )}
        </div>

        <div data-reveal="card" className="plan-card">
          <div className="plan-card-header">
            <p>{plan ? 'YOUR RECOMMENDED SUPPORT' : 'your launch game plan'}</p>
            <span className="font-bestie">Launch Ready!</span>
          </div>
          {plan ? (
            <Recommendation plan={plan} headingRef={headingRef} onReview={() => goTo(REVIEW_STEP)} onRestart={restart} />
          ) : (
            <div className="plan-preview">
              <h3 className="plan-card-title">Your recommendation shows up here.</h3>
              <p>Answer all four questions to find the support that fits where you are.</p>
              <div className="plan-progress" aria-hidden="true">
                {QUESTIONS.map(({ key }) => <span key={key} data-answered={answers[key]?.length ? '' : undefined} />)}
              </div>
              <p className="plan-progress-label">{answered} of {QUESTIONS.length} answered</p>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
