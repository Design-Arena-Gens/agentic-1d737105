import { useState } from 'react'
import Head from 'next/head'

const startups = [
  {
    id: 1,
    name: 'MicroAI',
    description: 'AI-powered code optimization for edge devices',
    teamSize: 3,
    founded: 2024,
    focus: 'Developer Tools',
    funding: 'Bootstrapped',
    url: 'https://microai.dev'
  },
  {
    id: 2,
    name: 'NanoML',
    description: 'Lightweight machine learning models for IoT',
    teamSize: 2,
    founded: 2024,
    focus: 'IoT & Edge Computing',
    funding: 'Pre-seed',
    url: 'https://nanoml.io'
  },
  {
    id: 3,
    name: 'SoloLLM',
    description: 'Personal AI assistant that runs entirely offline',
    teamSize: 1,
    founded: 2024,
    focus: 'Privacy & Personal AI',
    funding: 'Bootstrapped',
    url: 'https://solollm.com'
  },
  {
    id: 4,
    name: 'TinyPrompt',
    description: 'Prompt engineering tools for small teams',
    teamSize: 4,
    founded: 2023,
    focus: 'AI Infrastructure',
    funding: 'Seed',
    url: 'https://tinyprompt.ai'
  },
  {
    id: 5,
    name: 'PetiteData',
    description: 'AI-driven data labeling with minimal human intervention',
    teamSize: 3,
    founded: 2023,
    focus: 'Data Infrastructure',
    funding: 'Pre-seed',
    url: 'https://petitedata.com'
  },
  {
    id: 6,
    name: 'CompactVision',
    description: 'Computer vision models optimized for mobile devices',
    teamSize: 4,
    founded: 2024,
    focus: 'Computer Vision',
    funding: 'Seed',
    url: 'https://compactvision.ai'
  },
  {
    id: 7,
    name: 'MiniChat',
    description: 'Conversational AI for small business customer support',
    teamSize: 2,
    founded: 2024,
    focus: 'Customer Service',
    funding: 'Bootstrapped',
    url: 'https://minichat.io'
  },
  {
    id: 8,
    name: 'SmallBrain',
    description: 'AI copilot for indie developers and freelancers',
    teamSize: 3,
    founded: 2023,
    focus: 'Developer Tools',
    funding: 'Bootstrapped',
    url: 'https://smallbrain.dev'
  },
  {
    id: 9,
    name: 'TinyTranslate',
    description: 'Real-time translation AI for niche languages',
    teamSize: 4,
    founded: 2024,
    focus: 'Natural Language',
    funding: 'Pre-seed',
    url: 'https://tinytranslate.com'
  },
  {
    id: 10,
    name: 'LeanAI',
    description: 'AI model compression and deployment platform',
    teamSize: 4,
    founded: 2023,
    focus: 'AI Infrastructure',
    funding: 'Seed',
    url: 'https://leanai.tech'
  },
  {
    id: 11,
    name: 'ByteBot',
    description: 'AI automation for content creators and solopreneurs',
    teamSize: 2,
    founded: 2024,
    focus: 'Content & Marketing',
    funding: 'Bootstrapped',
    url: 'https://bytebot.ai'
  },
  {
    id: 12,
    name: 'NanoNeural',
    description: 'Neural network training for resource-constrained environments',
    teamSize: 3,
    founded: 2024,
    focus: 'Machine Learning',
    funding: 'Pre-seed',
    url: 'https://nanoneural.ai'
  }
]

export default function Home() {
  const [filter, setFilter] = useState('all')
  const [sortBy, setSortBy] = useState('name')

  const filteredStartups = startups
    .filter(s => {
      if (filter === 'all') return true
      if (filter === 'solo') return s.teamSize === 1
      if (filter === 'duo') return s.teamSize === 2
      if (filter === 'small') return s.teamSize >= 3 && s.teamSize <= 4
      return true
    })
    .sort((a, b) => {
      if (sortBy === 'name') return a.name.localeCompare(b.name)
      if (sortBy === 'teamSize') return a.teamSize - b.teamSize
      if (sortBy === 'founded') return b.founded - a.founded
      return 0
    })

  return (
    <>
      <Head>
        <title>AI Startups with Small Teams</title>
        <meta name="description" content="Discover AI startups with teams of 5 or fewer members" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>

      <div className="container">
        <header>
          <h1>🚀 AI Startups with Small Teams</h1>
          <p className="subtitle">Innovative AI companies with 5 or fewer team members</p>
        </header>

        <div className="controls">
          <div className="filter-group">
            <label>Filter by team size:</label>
            <div className="button-group">
              <button
                className={filter === 'all' ? 'active' : ''}
                onClick={() => setFilter('all')}
              >
                All
              </button>
              <button
                className={filter === 'solo' ? 'active' : ''}
                onClick={() => setFilter('solo')}
              >
                Solo (1)
              </button>
              <button
                className={filter === 'duo' ? 'active' : ''}
                onClick={() => setFilter('duo')}
              >
                Duo (2)
              </button>
              <button
                className={filter === 'small' ? 'active' : ''}
                onClick={() => setFilter('small')}
              >
                Small (3-4)
              </button>
            </div>
          </div>

          <div className="filter-group">
            <label>Sort by:</label>
            <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
              <option value="name">Name</option>
              <option value="teamSize">Team Size</option>
              <option value="founded">Year Founded</option>
            </select>
          </div>
        </div>

        <div className="stats">
          <div className="stat-card">
            <div className="stat-number">{filteredStartups.length}</div>
            <div className="stat-label">Startups</div>
          </div>
          <div className="stat-card">
            <div className="stat-number">
              {Math.round(filteredStartups.reduce((acc, s) => acc + s.teamSize, 0) / filteredStartups.length * 10) / 10}
            </div>
            <div className="stat-label">Avg Team Size</div>
          </div>
          <div className="stat-card">
            <div className="stat-number">
              {filteredStartups.filter(s => s.teamSize === 1).length}
            </div>
            <div className="stat-label">Solo Founders</div>
          </div>
        </div>

        <div className="grid">
          {filteredStartups.map(startup => (
            <div key={startup.id} className="card">
              <div className="card-header">
                <h2>{startup.name}</h2>
                <span className="badge">{startup.teamSize} {startup.teamSize === 1 ? 'person' : 'people'}</span>
              </div>
              <p className="description">{startup.description}</p>
              <div className="meta">
                <div className="meta-item">
                  <span className="label">Focus:</span>
                  <span className="value">{startup.focus}</span>
                </div>
                <div className="meta-item">
                  <span className="label">Founded:</span>
                  <span className="value">{startup.founded}</span>
                </div>
                <div className="meta-item">
                  <span className="label">Funding:</span>
                  <span className="value">{startup.funding}</span>
                </div>
              </div>
              <a href={startup.url} target="_blank" rel="noopener noreferrer" className="link">
                Visit Website →
              </a>
            </div>
          ))}
        </div>

        <footer>
          <p>Data last updated: October 2025</p>
          <p>Showcasing the lean and agile approach of small AI teams</p>
        </footer>
      </div>

      <style jsx>{`
        .container {
          min-height: 100vh;
          padding: 2rem;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;
        }

        header {
          text-align: center;
          color: white;
          margin-bottom: 3rem;
        }

        h1 {
          font-size: 3rem;
          margin: 0 0 1rem 0;
          text-shadow: 2px 2px 4px rgba(0,0,0,0.2);
        }

        .subtitle {
          font-size: 1.25rem;
          opacity: 0.95;
        }

        .controls {
          max-width: 1200px;
          margin: 0 auto 2rem;
          background: white;
          padding: 1.5rem;
          border-radius: 12px;
          box-shadow: 0 4px 6px rgba(0,0,0,0.1);
          display: flex;
          gap: 2rem;
          flex-wrap: wrap;
          align-items: center;
        }

        .filter-group {
          display: flex;
          align-items: center;
          gap: 1rem;
        }

        .filter-group label {
          font-weight: 600;
          color: #333;
        }

        .button-group {
          display: flex;
          gap: 0.5rem;
        }

        button {
          padding: 0.5rem 1rem;
          border: 2px solid #667eea;
          background: white;
          color: #667eea;
          border-radius: 6px;
          cursor: pointer;
          font-weight: 600;
          transition: all 0.2s;
        }

        button:hover {
          background: #f0f0f0;
        }

        button.active {
          background: #667eea;
          color: white;
        }

        select {
          padding: 0.5rem 1rem;
          border: 2px solid #667eea;
          border-radius: 6px;
          font-weight: 600;
          color: #667eea;
          background: white;
          cursor: pointer;
        }

        .stats {
          max-width: 1200px;
          margin: 0 auto 2rem;
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: 1rem;
        }

        .stat-card {
          background: white;
          padding: 1.5rem;
          border-radius: 12px;
          box-shadow: 0 4px 6px rgba(0,0,0,0.1);
          text-align: center;
        }

        .stat-number {
          font-size: 2.5rem;
          font-weight: bold;
          color: #667eea;
        }

        .stat-label {
          color: #666;
          font-size: 0.9rem;
          margin-top: 0.5rem;
        }

        .grid {
          max-width: 1200px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
          gap: 1.5rem;
        }

        .card {
          background: white;
          border-radius: 12px;
          padding: 1.5rem;
          box-shadow: 0 4px 6px rgba(0,0,0,0.1);
          transition: transform 0.2s, box-shadow 0.2s;
        }

        .card:hover {
          transform: translateY(-4px);
          box-shadow: 0 8px 12px rgba(0,0,0,0.15);
        }

        .card-header {
          display: flex;
          justify-content: space-between;
          align-items: start;
          margin-bottom: 1rem;
        }

        .card h2 {
          margin: 0;
          color: #333;
          font-size: 1.5rem;
        }

        .badge {
          background: #667eea;
          color: white;
          padding: 0.25rem 0.75rem;
          border-radius: 20px;
          font-size: 0.85rem;
          font-weight: 600;
          white-space: nowrap;
        }

        .description {
          color: #666;
          line-height: 1.6;
          margin-bottom: 1rem;
        }

        .meta {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
          margin-bottom: 1rem;
          padding: 1rem;
          background: #f8f9fa;
          border-radius: 8px;
        }

        .meta-item {
          display: flex;
          justify-content: space-between;
          font-size: 0.9rem;
        }

        .label {
          color: #888;
          font-weight: 600;
        }

        .value {
          color: #333;
          font-weight: 500;
        }

        .link {
          display: inline-block;
          color: #667eea;
          text-decoration: none;
          font-weight: 600;
          transition: color 0.2s;
        }

        .link:hover {
          color: #764ba2;
        }

        footer {
          max-width: 1200px;
          margin: 3rem auto 0;
          text-align: center;
          color: white;
          opacity: 0.9;
        }

        footer p {
          margin: 0.5rem 0;
        }

        @media (max-width: 768px) {
          .container {
            padding: 1rem;
          }

          h1 {
            font-size: 2rem;
          }

          .controls {
            flex-direction: column;
            align-items: stretch;
          }

          .filter-group {
            flex-direction: column;
            align-items: stretch;
          }

          .button-group {
            flex-wrap: wrap;
          }

          .grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </>
  )
}
