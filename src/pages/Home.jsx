import { Link } from 'react-router-dom'

const featuredProjects = [
  {
    emoji: '🌫️',
    title: 'Air Quality Analysis',
    desc: 'Analyzed pollution patterns and environmental trends using data visualization and statistical techniques.',
    tech: ['Python', 'Pandas', 'Matplotlib', 'Seaborn'],
    category: 'Data Analysis',
  },
  {
    emoji: '📚',
    title: 'Predicting Student Performance',
    desc: 'Built an ML model to predict student academic performance and identify at-risk students early.',
    tech: ['Python', 'Scikit-learn', 'Pandas', 'Matplotlib'],
    category: 'Machine Learning',
  },
  {
    emoji: '🌙',
    title: 'Predicting Chronotype',
    desc: 'Developed a classification model to predict individual chronotypes based on lifestyle and sleep data.',
    tech: ['Python', 'Scikit-learn', 'NumPy', 'Matplotlib'],
    category: 'Machine Learning',
  },
]

function Home() {
  return (
    <div style={{ background: '#0a0a0f', minHeight: '100vh', color: 'white' }}>

      {/* Hero */}
      <section className="min-h-screen flex items-center px-8 md:px-20 pt-24 pb-10 gap-10 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 rounded-full opacity-10"
          style={{ background: 'radial-gradient(circle, #7c3aed, transparent)', transform: 'translate(30%, -30%)' }} />

        {/* Left - Text */}
        <div className="flex-1 flex flex-col gap-5 z-10">
          <div className="inline-flex items-center gap-2 border border-purple-700 bg-purple-950 text-purple-300 text-sm px-4 py-1 rounded-full w-fit">
            <span className="w-2 h-2 rounded-full bg-purple-400 animate-pulse"></span>
            Available for opportunities
          </div>

          <div>
            <h1 className="text-4xl md:text-5xl font-bold leading-tight">
              Hi, I'm <span className="text-purple-400">Chhen Seoklai</span>
            </h1>
            <p className="text-xl text-gray-400 mt-3">
              Year 3 Data Science Student @ ITC
            </p>
          </div>

          <p className="text-gray-500 max-w-md leading-relaxed">
            Passionate about transforming data into meaningful insights.
            Experienced in machine learning, data analysis, and visualization. 🚀
          </p>

          {/* Skill Tags */}
          <div className="flex flex-wrap gap-2">
            {['Python', 'Machine Learning', 'Data Analysis', 'Scikit-learn', 'React'].map((s) => (
              <span key={s} className="bg-purple-950 border border-purple-800 text-purple-300 text-xs px-3 py-1 rounded-full">
                {s}
              </span>
            ))}
          </div>

          {/* Buttons */}
          <div className="flex gap-4">
            <Link to="/projects" className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-3 rounded-full text-sm font-semibold transition">
              View Projects
            </Link>
            <Link to="/contact" className="border border-purple-600 hover:bg-purple-600 text-white px-6 py-3 rounded-full text-sm font-semibold transition">
              Contact Me
            </Link>
          </div>

          {/* Social Links */}
          <div className="flex gap-6 mt-2">
            <a href="https://github.com/Chhen-Seoklai" target="_blank" className="text-gray-500 hover:text-purple-400 text-sm transition">
              GitHub →
            </a>
            <a href="https://www.linkedin.com/in/seoklai-chhen-23858a3a6/" target="_blank" className="text-gray-500 hover:text-purple-400 text-sm transition">
              LinkedIn →
            </a>
            <a href="mailto:seoklaiichhen@gmail.com" className="text-gray-500 hover:text-purple-400 text-sm transition">
              Email →
            </a>
          </div>
        </div>

        {/* Right - Profile Photo */}
        <div className="hidden md:flex flex-1 justify-center items-center">
          <div className="relative">
            <div className="absolute inset-0 rounded-full"
              style={{ background: 'rgba(124,58,237,0.2)', transform: 'scale(1.1)' }} />
            <div className="relative w-72 h-72 rounded-full border-2 border-purple-600 overflow-hidden">
              <img
                src="src/assets/hero.png"
                alt="Chhen Seoklai"
                className="w-full h-full object-cover"
                onError={(e) => {
                  e.target.src = 'https://placehold.co/400x400/4c1d95/ffffff?text=CS'
                }}
              />
            </div>
            <div className="absolute -bottom-2 -left-10 bg-gray-900 border border-purple-800 rounded-xl px-3 py-2 text-xs text-purple-300 whitespace-nowrap">
              📊 Data Science Student
            </div>
            <div className="absolute -top-2 -right-10 bg-gray-900 border border-purple-800 rounded-xl px-3 py-2 text-xs text-purple-300 whitespace-nowrap">
              🎓 ITC Year 3
            </div>
          </div>
        </div>
      </section>

      {/* Stats Bar */}
      <div className="grid grid-cols-3 border-t border-b border-purple-950 bg-gray-950">
        {[
          { num: '4+', label: 'DS Projects' },
          { num: '5+', label: 'Tools & Libraries' },
          { num: '3rd', label: 'Year at ITC' },
        ].map((s) => (
          <div key={s.label} className="text-center py-8 border-r border-purple-950 last:border-r-0">
            <div className="text-3xl font-bold text-purple-400">{s.num}</div>
            <div className="text-gray-500 text-sm mt-1">{s.label}</div>
          </div>
        ))}
      </div>

      {/* What I Do */}
      <section className="py-20 px-8 md:px-20">
        <h2 className="text-3xl font-bold text-white mb-2">What I Do</h2>
        <p className="text-gray-500 mb-10">Skills and expertise I bring to the table</p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { icon: '🤖', title: 'Machine Learning', desc: 'Building predictive models and classification systems using Scikit-learn and Python.' },
            { icon: '📊', title: 'Data Analysis', desc: 'Exploring and analyzing datasets to uncover patterns, trends, and actionable insights.' },
            { icon: '📈', title: 'Data Visualization', desc: 'Creating clear and compelling charts and dashboards using Matplotlib and Seaborn.' },
          ].map((item) => (
            <div key={item.title} className="bg-gray-900 border border-purple-950 hover:border-purple-700 rounded-2xl p-6 transition">
              <div className="w-10 h-10 rounded-xl bg-purple-950 flex items-center justify-center text-xl mb-4">
                {item.icon}
              </div>
              <h3 className="text-white font-semibold mb-2">{item.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Projects */}
      <section className="py-20 px-8 md:px-20 bg-gray-950">
        <h2 className="text-3xl font-bold text-white mb-2">Featured Projects</h2>
        <p className="text-gray-500 mb-10">A selection of my recent data science work</p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {featuredProjects.map((p) => (
            <div key={p.title} className="bg-gray-900 border border-purple-950 hover:border-purple-700 rounded-2xl p-6 flex flex-col gap-3 transition">
              <div className="flex justify-between items-start">
                <span className="text-3xl">{p.emoji}</span>
                <span className="bg-purple-950 text-purple-300 text-xs px-3 py-1 rounded-full border border-purple-900">
                  {p.category}
                </span>
              </div>
              <h3 className="text-white font-semibold">{p.title}</h3>
              <p className="text-gray-500 text-sm flex-1 leading-relaxed">{p.desc}</p>
              <div className="flex flex-wrap gap-2">
                {p.tech.map((t) => (
                  <span key={t} className="bg-gray-800 text-gray-300 text-xs px-2 py-1 rounded-md">{t}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
        <div className="text-center mt-10">
          <Link to="/projects" className="border border-purple-600 hover:bg-purple-600 text-white px-8 py-3 rounded-full text-sm font-semibold transition">
            View All Projects →
          </Link>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-8 md:mx-20 my-16 bg-purple-950 border border-purple-800 rounded-3xl p-10 flex flex-col md:flex-row items-center justify-between gap-6">
        <div>
          <h2 className="text-2xl font-bold text-white mb-2">Let's Work Together</h2>
          <p className="text-gray-400 text-sm">Open to internships, research collaborations & cool data projects</p>
        </div>
        <div className="flex gap-4">
          <Link to="/contact" className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-3 rounded-full text-sm font-semibold transition">
            Get In Touch
          </Link>
          <Link to="/resume" className="border border-purple-500 hover:bg-purple-800 text-white px-6 py-3 rounded-full text-sm font-semibold transition">
            View Resume
          </Link>
        </div>
      </section>

    </div>
  )
}

export default Home