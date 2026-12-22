import { Bug, Code, Coffee, Database, Globe, Monitor, Network, Rocket } from 'lucide-react'

// id предмета → иконка
const icons = {
  python: Code,
  java: Coffee,
  web: Globe,
  databases: Database,
  networks: Network,
  systems: Monitor,
  testing: Bug,
  devops: Rocket,
}

function StudyTopics({ topics }) {
  return (
    <ul className="topics">
      {topics.map((topic) => {
        const Icon = icons[topic.id]
        return (
          <li key={topic.id}>
            <span className="topic-icon">
              <Icon size={22} aria-hidden="true" />
            </span>
            <div>
              <h3>{topic.title}</h3>
              <p>{topic.text}</p>
            </div>
          </li>
        )
      })}
    </ul>
  )
}

export default StudyTopics
