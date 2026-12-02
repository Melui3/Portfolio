import { Link } from 'react-router-dom'
import { content } from '../../maximum-attack/content.js'

const { skills, projects } = content

export default function Skills() {
  return <article className="rubric">
    <p className="eyebrow">{skills.eyebrow}</p><h1>{skills.title}</h1><p>{skills.intro}</p>
    <div className="editorial-grid skill-grid">{skills.groups.map(text => {
      const [title, body] = text.split(' — ')
      return <section className="editorial-card" key={title}><h3>{title}</h3><p>{body}</p></section>
    })}</div>
    <h2>{skills.projects[0]}</h2><p>{skills.projects[1]}</p>
    <ul>{skills.projects.slice(2).map((text,index) => <li key={text}><Link to={`/projets/${projects[index].id}/vision/`}>{text}</Link></li>)}</ul>
    <h2>Formation</h2><ul>{skills.training.map(text => <li key={text}>{text}</li>)}</ul>
  </article>
}
