import { useState } from 'react'

const projects = [
  {
    title: 'Diabetes Prediction Model',
    category: 'Machine Learning',
    emoji: '🏥',
    desc: 'ML model predicting type-2 diabetes risk using clinical data with 85% accuracy.',
    tech: ['Python', 'Scikit-learn', 'Pandas', 'Matplotlib'],
    github: '#',
    date: '2024',
    type: 'Team Project',
    results: ['85% accuracy', 'Identified top risk factors'],
  },
  {
    title: 'Sales Data Dashboard',
    category: 'Data Visualization',
    emoji: '📊',
    desc: 'Interactive dashboard visualizing sales trends and KPIs using Python.',
    tech: ['Python', 'Plotly', 'Pandas', 'Seaborn'],
    github: '#',
    date: '2024',
    type: 'Solo Project',
    results: ['Interactive charts', 'Real-time filtering'],
  },
  {
    title: 'Movie Recommendation System',
    category: 'Machine Learning',
    emoji: '🎬',
    desc: 'Collaborative filtering recommendation system using user ratings data.',
    tech: ['Python', 'Scikit-learn', 'NumPy', 'Pandas'],
    github: '#',
    date: '2023',
    type: 'Solo Project',
    results: ['90% user satisfaction', 'Handles 10k+ movies'],
  },
  {
    title: 'Student Performance Analysis',
    category: 'Data Analysis',
    emoji: '📚',
    desc: 'Statistical analysis of student performance across subjects and demographics.',
    tech: ['Python', 'Pandas', 'Matplotlib', 'Seaborn'],
    github: '#',
    date: '2023',
    type: 'Team Project',
    results: ['Key insights found', 'Presented to faculty'],
  },
  {
    title: 'Sentiment Analysis on Reviews',
    category: 'NLP',
    emoji: '💬',
    desc: 'NLP model classifying customer reviews as positive, negative, or neutral.',
    tech: ['Python', 'NLTK', 'Scikit-learn', 'Pandas'],
    github: '#',
    date: '2024',
    type: 'Solo Project',
    results: ['88% accuracy', '50k reviews processed'],
  },
  {
    title: 'Portfolio Website',
    category: 'Web Development',
    emoji: '🌐',
    desc: 'Personal portfolio built with React and TailwindCSS.',
    tech: ['React', 'TailwindCSS', 'Vite'],
    github: '#',
    date: '2025',
    type: 'Solo Project',
    results: ['Responsive design', 'Deployed on Vercel'],
  },
]

const categories = ['All', 'Machine Learning', 'Data Visualization', 'Data Analysis', 'NLP', 'Web Development']

function Projects() {
  const [active, setActive] = useState('All')

  const filtered = active === 'All' ? projects : projects.filter((p) => p.category === active)

  return (
    <div style={{ background: '#0a0a0f', minHeight: '100vh', color: 'white' }}>
      <div className="max-w-6xl mx-auto px-8 py-28">

        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-white mb-3">My <span className="text-purple-400">Projects</span></h1>
          <p className="text-gray-500 max-w-xl mx-auto">
            A collection of data science and web development projects showcasing my skills in ML, analytics, and visualization.
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition ${
                active === cat
                  ? 'bg-purple-600 text-white'
                  : 'border border-purple-900 text-gray-400 hover:border-purple-600 hover:text-purple-300'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Project Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {filtered.map((p) => (
            <div key={p.title} className="bg-gray-900 border border-purple-950 hover:border-purple-700 rounded-2xl p-6 flex flex-col gap-3 transition">
              <div className="flex justify-between items-start">
                <div className="text-3xl">{p.emoji}</div>
                <span className="bg-purple-950 text-purple-300 text-xs px-3 py-1 rounded-full border border-purple-900">{p.category}</span>
              </div>
              <h3 className="text-white font-semibold">{p.title}</h3>
              <p className="text-gray-500 text-sm flex-1 leading-relaxed">{p.desc}</p>
              <div className="flex flex-wrap gap-2">
                {p.tech.map((t) => (
                  <span key={t} className="bg-gray-800 text-gray-300 text-xs px-2 py-1 rounded-md">{t}</span>
                ))}
              </div>
              <div className="border-t border-purple-950 pt-3 flex justify-between items-center">
                <div className="flex flex-col gap-1">
                  <span className="text-gray-600 text-xs">{p.type} • {p.date}</span>
                </div>
                <a href={p.github} className="text-purple-400 hover:text-purple-300 text-sm transition">GitHub →</a>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-16 bg-gray-900 border border-purple-950 rounded-3xl p-10">
          <h2 className="text-2xl font-bold text-white mb-3">Interested in Collaborating?</h2>
          <p className="text-gray-500 mb-6 max-w-md mx-auto">Always looking for exciting data science projects, research opportunities, or internships.</p>
          <div className="flex justify-center gap-4">
            <a href="/contact" className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-3 rounded-full text-sm font-semibold transition">Get In Touch</a>
            <a href="/resume" className="border border-purple-600 hover:bg-purple-600 text-white px-6 py-3 rounded-full text-sm font-semibold transition">View Resume</a>
          </div>
        </div>

      </div>
    </div>
  )
}

export default Projects