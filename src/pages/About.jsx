import { useState } from 'react'
import { content } from '../../maximum-attack/content.js'

const { about } = content
const split = text => text.split(' — ')

export default function About() {
  const [active, setActive] = useState(0)
  return <article className="rubric">
    <p className="eyebrow">{about.eyebrow}</p><h1>{about.title}</h1>
    {about.intro.map(text => <p key={text}>{text}</p>)}
    <h2>{about.method}</h2>
    <div className="rubric-method" role="group" aria-label="Choisir une étape de la méthode">
      {about.steps.map((text, index) => <button key={text} type="button" className="secondary"
        aria-pressed={active === index} aria-controls={`methode-${index}`} onClick={() => setActive(index)}>
        {split(text)[0].replace(/^\d+ /, '')}
      </button>)}
    </div>
    <ol className="rubric-cards editorial-grid">
      {about.steps.map((text,index) => {
        const [title, body] = split(text)
        return <li id={`methode-${index}`} className="editorial-card" key={title} data-current={active === index}><h3>{title}</h3><p>{body}</p></li>
      })}
    </ol>
    <h2>{about.engagements}</h2>
    <div className="editorial-grid">{about.commitments.map(text => {
      const [title, body] = split(text)
      return <section className="editorial-card" key={title}><h3>{title}</h3><p>{body}</p></section>
    })}</div>
    <h2>{about.closing[0]}</h2><p>{about.closing[1]}</p>
  </article>
}
