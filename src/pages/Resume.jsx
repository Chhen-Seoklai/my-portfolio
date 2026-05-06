// Add this above the return statement in Resume.jsx

const projects = [
  {
    title: 'Air Quality Analysis',
    type: 'Group Project',
    period: '2024',
    category: 'Data Analysis & Visualization',
    emoji: '🌫️',
    desc: 'Analyzed air quality datasets to identify pollution patterns and environmental trends across multiple regions. Applied data cleaning, exploratory data analysis, and visualization techniques to extract meaningful insights.',
    tech: ['Python', 'Pandas', 'Matplotlib', 'Seaborn', 'NumPy'],
    points: [
      'Cleaned and preprocessed large air quality datasets with missing values and outliers',
      'Visualized pollution trends across time and geography using Matplotlib and Seaborn',
      'Identified key environmental factors contributing to poor air quality',
      'Collaborated with team members to present findings and actionable insights',
    ],
  },
  {
    title: 'Fashion Retail Sales Analysis',
    type: 'Group Project',
    period: '2024',
    category: 'Data Analysis & Visualization',
    emoji: '👗',
    desc: 'Conducted end-to-end sales data analysis for a fashion retail dataset to uncover purchasing behavior, seasonal trends, and top-performing product categories.',
    tech: ['Python', 'Pandas', 'Matplotlib', 'Seaborn', 'NumPy'],
    points: [
      'Performed exploratory data analysis to identify best-selling products and peak sales periods',
      'Built visualizations to communicate sales trends and customer purchasing patterns',
      'Generated data-driven recommendations to improve retail performance',
      'Worked collaboratively to divide analytical tasks and consolidate findings',
    ],
  },
  {
    title: 'Predicting Student Performance',
    type: 'Group Project',
    period: '2024',
    category: 'Machine Learning',
    emoji: '📚',
    desc: 'Built a machine learning model to predict student academic performance based on demographic, behavioral, and academic features. Aimed to help educators identify at-risk students early.',
    tech: ['Python', 'Pandas', 'Scikit-learn', 'Matplotlib', 'Seaborn'],
    points: [
      'Preprocessed and engineered features from student demographic and academic datasets',
      'Trained and evaluated multiple classification models including Decision Tree and Random Forest',
      'Achieved strong predictive accuracy in identifying at-risk students',
      'Presented model results and recommendations to class with visual reports',
    ],
  },
  {
    title: 'Predicting Chronotype',
    type: 'Group Project',
    period: '2025',
    category: 'Machine Learning',
    emoji: '🌙',
    desc: 'Developed a machine learning model to classify individuals as morning or evening types (chronotypes) based on lifestyle, sleep, and behavioral data — contributing to research in sleep science and personalized health.',
    tech: ['Python', 'Pandas', 'Scikit-learn', 'NumPy', 'Matplotlib'],
    points: [
      'Collected and preprocessed behavioral and sleep-pattern data for model training',
      'Applied classification algorithms to predict chronotype with high accuracy',
      'Analyzed key lifestyle features that most influence sleep chronotype',
      'Collaborated with team to validate model results and document findings',
    ],
  },
]

function Resume() {
  return (
    <div style={{ background: '#0a0a0f', minHeight: '100vh', color: 'white' }}>
      <div className="max-w-4xl mx-auto px-8 py-28">

        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-white mb-3">CHHEN <span className="text-purple-400">SEOKLAI</span></h1>
          <p className="text-gray-400 text-lg mb-2">Year 3 Data Science Student</p>
          <p className="text-gray-500 text-sm mb-6">Phnom Penh, Cambodia • Available for Internships</p>
          <div className="flex justify-center gap-4">
            <a href="mailto:you@email.com" className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-2 rounded-full text-sm font-semibold transition">
              Download CV
            </a>
            <a href="https://github.com/Chhen-Seoklai" target="_blank" className="border border-purple-600 hover:bg-purple-600 text-white px-6 py-2 rounded-full text-sm font-semibold transition">
              GitHub
            </a>
          </div>
        </div>

        {/* Education */}
        <div className="mb-14">
          <h2 className="text-xl font-bold text-purple-400 border-b border-purple-900 pb-3 mb-6">Education</h2>
          <div className="flex flex-col gap-6">
            {[
              {
                degree: 'Bachelor of Science in Data Science',
                school: 'Your University Name',
                year: '2023 - 2026 (Expected)',
                location: 'Phnom Penh, Cambodia',
                gpa: '3.X',
                courses: ['Machine Learning', 'Data Visualization', 'Statistics', 'Python Programming', 'Database Systems', 'Linear Algebra'],
              },
              {
                degree: 'High School Diploma',
                school: 'BosKnor High School',
                year: '2020 - 2023',
                location: 'Kampong Cham, Cambodia',
                Grade: '__',
                courses: [],
              },
            ].map((edu) => (
              <div key={edu.degree} className="bg-gray-900 border border-purple-950 rounded-2xl p-6">
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <h3 className="text-white font-semibold text-lg">{edu.degree}</h3>
                    <p className="text-purple-400 text-sm">{edu.school}</p>
                    <p className="text-gray-500 text-sm">{edu.location}</p>
                  </div>
                  <div className="text-right">
                    <span className="text-gray-400 text-sm">{edu.year}</span>
                    <p className="text-purple-300 text-sm font-semibold">GPA: {edu.gpa}</p>
                  </div>
                </div>
                {edu.courses.length > 0 && (
                  <div className="mt-4">
                    <p className="text-gray-500 text-xs mb-2">Relevant Coursework:</p>
                    <div className="flex flex-wrap gap-2">
                      {edu.courses.map((c) => (
                        <span key={c} className="bg-purple-950 text-purple-300 text-xs px-3 py-1 rounded-full border border-purple-900">{c}</span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Technical Skills */}
        <div className="mb-14">
          <h2 className="text-xl font-bold text-purple-400 border-b border-purple-900 pb-3 mb-6">Technical Skills</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              { category: 'Programming Languages', skills: ['Python', 'R', 'SQL', 'JavaScript', 'C/C++'] },
              { category: 'Data Science Libraries', skills: ['Pandas', 'NumPy', 'Scikit-learn', 'TensorFlow', 'Matplotlib', 'Seaborn'] },
              { category: 'Web Development', skills: ['React', 'HTML/CSS', 'TailwindCSS', 'FastAPI'] },
              { category: 'Tools & Technologies', skills: ['Git/GitHub', 'Jupyter', 'VS Code', 'Google Colab', 'Docker'] },
            ].map((group) => (
              <div key={group.category} className="bg-gray-900 border border-purple-950 rounded-2xl p-5">
                <h3 className="text-white font-semibold mb-3 text-sm">{group.category}</h3>
                <div className="flex flex-wrap gap-2">
                  {group.skills.map((s) => (
                    <span key={s} className="bg-purple-950 text-purple-300 text-xs px-3 py-1 rounded-full border border-purple-900">{s}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Academic Experience */}
<div className="mb-14">
  <h2 className="text-xl font-bold text-purple-400 border-b border-purple-900 pb-3 mb-6">Academic Experience</h2>
  <div className="flex flex-col gap-6">

    {/* Leadership */}
    <div className="bg-gray-900 border border-purple-950 rounded-2xl p-6">
      <div className="flex justify-between items-start mb-3">
        <div>
          <h3 className="text-white font-semibold">Project Team Leader</h3>
          <p className="text-purple-400 text-sm">ITC — Year 3 Data Science Projects</p>
          <p className="text-gray-500 text-sm">Phnom Penh, Cambodia</p>
        </div>
        <span className="text-gray-400 text-sm">2023 — Present</span>
      </div>
      <ul className="flex flex-col gap-2">
        {[
          'Led team of students across multiple data science projects from planning to final presentation',
          'Assigned tasks based on team members strengths and monitored project progress',
          'Coordinated team meetings, resolved blockers, and ensured timely delivery of results',
          'Presented project findings and visualizations to lecturers and classmates',
        ].map((p) => (
          <li key={p} className="text-gray-400 text-sm flex gap-2">
            <span className="text-purple-400 mt-1">→</span> {p}
          </li>
        ))}
      </ul>
    </div>

  </div>
</div>

{/* Projects */}
<div className="mb-14">
  <h2 className="text-xl font-bold text-purple-400 border-b border-purple-900 pb-3 mb-6">Key Projects</h2>
  <div className="flex flex-col gap-6">
    {projects.map((p) => (
      <div key={p.title} className="bg-gray-900 border border-purple-950 rounded-2xl p-6">
        <div className="flex justify-between items-start mb-3">
          <div className="flex items-center gap-3">
            <span className="text-2xl">{p.emoji}</span>
            <div>
              <h3 className="text-white font-semibold">{p.title}</h3>
              <p className="text-purple-400 text-xs">{p.category} • {p.type}</p>
            </div>
          </div>
          <span className="text-gray-500 text-sm">{p.period}</span>
        </div>
        <p className="text-gray-400 text-sm mb-3 leading-relaxed">{p.desc}</p>
        <ul className="flex flex-col gap-2 mb-4">
          {p.points.map((point) => (
            <li key={point} className="text-gray-400 text-sm flex gap-2">
              <span className="text-purple-400 mt-1">→</span> {point}
            </li>
          ))}
        </ul>
        <div className="flex flex-wrap gap-2">
          {p.tech.map((t) => (
            <span key={t} className="bg-purple-950 text-purple-300 text-xs px-3 py-1 rounded-full border border-purple-900">{t}</span>
          ))}
        </div>
      </div>
    ))}
  </div>
</div>

        {/* Certifications
        <div className="mb-14">
          <h2 className="text-xl font-bold text-purple-400 border-b border-purple-900 pb-3 mb-6">Certifications</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              { name: 'Machine Learning Specialization', issuer: 'Coursera / DeepLearning.AI', year: '2024' },
              { name: 'Python for Data Science', issuer: 'IBM / Coursera', year: '2023' },
            ].map((cert) => (
              <div key={cert.name} className="bg-gray-900 border border-purple-950 rounded-2xl p-5 flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-purple-950 flex items-center justify-center text-lg">🏆</div>
                <div>
                  <p className="text-white text-sm font-semibold">{cert.name}</p>
                  <p className="text-purple-400 text-xs">{cert.issuer}</p>
                  <p className="text-gray-500 text-xs">{cert.year}</p>
                </div>
              </div>
            ))}
          </div>
        </div> */}

        {/* Activities & Volunteering */}
<div className="mb-14">
  <h2 className="text-xl font-bold text-purple-400 border-b border-purple-900 pb-3 mb-6">
    Activities & Volunteering
  </h2>
  <div className="flex flex-col gap-4">
    {[
      {
        emoji: '🤖',
        title: 'Data Science Club Member',
        org: 'ITC Data Science & AI Club',
        period: '2023 — Present',
        location: 'Phnom Penh, Cambodia',
        points: [
          'Participated in weekly workshops on machine learning, deep learning, and data visualization',
          'Collaborated with peers on mini hackathons and data challenges',
          'Shared knowledge by presenting project findings to club members',
        ],
      },
      {
        emoji: '🏫',
        title: 'Peer Tutoring Volunteer',
        org: 'ITC Student Support Program',
        period: '2024 — Present',
        location: 'Phnom Penh, Cambodia',
        points: [
          'Volunteered to tutor Year 1 and Year 2 students in Python programming and statistics',
          'Helped struggling students understand core data science concepts through one-on-one sessions',
          'Prepared simple learning materials and practice exercises for tutees',
        ],
      },
      {
        emoji: '🌱',
        title: 'Environmental Data Volunteering',
        org: 'Youth for Environment Cambodia',
        period: 'June 2024',
        location: 'Phnom Penh, Cambodia',
        points: [
          'Volunteered in a community project collecting and organizing local air quality data',
          'Assisted in creating simple visualizations to present environmental findings to local communities',
          'Raised awareness about pollution and environmental issues among youth participants',
        ],
      },
      {
        emoji: '💻',
        title: 'Tech Workshop Facilitator',
        org: 'ITC Open Day & Community Outreach',
        period: 'March 2024',
        location: 'Phnom Penh, Cambodia',
        points: [
          'Helped organize and facilitate a beginner-friendly Python workshop for high school students',
          'Introduced participants to basic programming and data concepts in an engaging way',
          'Assisted students in completing their first hands-on coding exercises',
        ],
      },
      {
        emoji: '🎗️',
        title: 'Charity & Community Volunteer',
        org: 'Youth Heart Cambodia',
        period: 'November 2024',
        location: 'Rural Cambodia',
        points: [
          'Participated in a charity trip to support underprivileged students in rural areas',
          'Assisted in distributing educational materials and school supplies to children',
          'Engaged with local communities to understand educational challenges in rural regions',
        ],
      },
    ].map((act) => (
      <div key={act.title} className="bg-gray-900 border border-purple-950 rounded-2xl p-6">
        <div className="flex justify-between items-start mb-3">
          <div className="flex items-center gap-3">
            <span className="text-2xl">{act.emoji}</span>
            <div>
              <h3 className="text-white font-semibold">{act.title}</h3>
              <p className="text-purple-400 text-xs">{act.org}</p>
              <p className="text-gray-500 text-xs">{act.location}</p>
            </div>
          </div>
          <span className="text-gray-500 text-sm">{act.period}</span>
        </div>
        <ul className="flex flex-col gap-2">
          {act.points.map((point) => (
            <li key={point} className="text-gray-400 text-sm flex gap-2">
              <span className="text-purple-400 mt-1">→</span> {point}
            </li>
          ))}
        </ul>
      </div>
    ))}
  </div>
</div>

      </div>
    </div>

    
  )
}

export default Resume