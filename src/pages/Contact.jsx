import { useState } from 'react'

function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [sent, setSent] = useState(false)

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = () => {
    if (!form.name || !form.email || !form.message) return
    setSent(true)
  }

  return (
    <div style={{ background: '#0a0a0f', minHeight: '100vh', color: 'white' }}>
      <div className="max-w-6xl mx-auto px-8 py-28">

        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-white mb-3">Get <span className="text-purple-400">In Touch</span></h1>
          <p className="text-gray-500 max-w-xl mx-auto">
            I'm always open to discussing data science opportunities, research collaborations, or just chatting about ML and AI!
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">

          {/* Contact Form */}
          <div className="bg-gray-900 border border-purple-950 rounded-2xl p-8 flex flex-col gap-4">
            <h2 className="text-white font-semibold text-lg mb-2">Send Me a Message</h2>

            {sent ? (
              <div className="flex flex-col items-center justify-center py-12 gap-4">
                <div className="text-5xl">🎉</div>
                <p className="text-purple-400 font-semibold">Message Sent!</p>
                <p className="text-gray-500 text-sm text-center">Thanks for reaching out! I'll get back to you soon.</p>
                <button onClick={() => setSent(false)} className="border border-purple-600 text-purple-400 px-6 py-2 rounded-full text-sm transition hover:bg-purple-600 hover:text-white">
                  Send Another
                </button>
              </div>
            ) : (
              <>
                <input
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Full Name"
                  className="bg-gray-800 border border-purple-950 focus:border-purple-600 rounded-xl px-4 py-3 text-white placeholder-gray-600 outline-none text-sm transition"
                />
                <input
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="Email Address"
                  className="bg-gray-800 border border-purple-950 focus:border-purple-600 rounded-xl px-4 py-3 text-white placeholder-gray-600 outline-none text-sm transition"
                />
                <input
                  name="subject"
                  value={form.subject}
                  onChange={handleChange}
                  placeholder="Subject"
                  className="bg-gray-800 border border-purple-950 focus:border-purple-600 rounded-xl px-4 py-3 text-white placeholder-gray-600 outline-none text-sm transition"
                />
                <textarea
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  rows="5"
                  placeholder="Your Message"
                  className="bg-gray-800 border border-purple-950 focus:border-purple-600 rounded-xl px-4 py-3 text-white placeholder-gray-600 outline-none text-sm transition resize-none"
                />
                <button
                  onClick={handleSubmit}
                  className="bg-purple-600 hover:bg-purple-700 text-white font-semibold py-3 rounded-xl transition text-sm"
                >
                  Send Message 🚀
                </button>
              </>
            )}
          </div>

          {/* Contact Info */}
          <div className="flex flex-col gap-6">

            {/* Info Cards */}
            <div className="flex flex-col gap-4">
              {[
                { icon: '📧', label: 'Email', value: 'seoklaiichhen@gmail.com', link: 'mailto:seoklaiichhen@gmail.com' },
                { icon: '📍', label: 'Location', value: 'Phnom Penh, Cambodia', link: null },
                { icon: '💼', label: 'Status', value: 'Available for Internships', link: null },
              ].map((info) => (
                <div key={info.label} className="bg-gray-900 border border-purple-950 rounded-2xl p-5 flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl bg-purple-950 flex items-center justify-center text-lg">{info.icon}</div>
                  <div>
                    <p className="text-gray-500 text-xs">{info.label}</p>
                    {info.link
                      ? <a href={info.link} className="text-purple-400 text-sm hover:underline">{info.value}</a>
                      : <p className="text-white text-sm">{info.value}</p>
                    }
                  </div>
                </div>
              ))}
            </div>

            {/* Social Links */}
            <div className="bg-gray-900 border border-purple-950 rounded-2xl p-5">
              <h3 className="text-white font-semibold mb-4 text-sm">Connect With Me</h3>
              <div className="flex flex-col gap-3">
                {[
                  { icon: '🐙', label: 'GitHub', handle: '@chhen-seoklai', link: 'https://github.com/Chhen-Seoklai' },
                  { icon: '💼', label: 'LinkedIn', handle: 'Seoklai Chhen', link: 'https://www.linkedin.com/in/seoklai-chhen-23858a3a6/' },
                  { icon: '✈️', label: 'Telegram', handle: '@istuurr', link: '#' },
                ].map((s) => (
                  <a key={s.label} href={s.link} target="_blank"
                    className="flex items-center gap-3 p-3 rounded-xl hover:bg-gray-800 transition">
                    <div className="w-9 h-9 rounded-xl bg-purple-950 flex items-center justify-center text-base">{s.icon}</div>
                    <div>
                      <p className="text-white text-sm font-medium">{s.label}</p>
                      <p className="text-gray-500 text-xs">{s.handle}</p>
                    </div>
                    <span className="ml-auto text-purple-400 text-sm">→</span>
                  </a>
                ))}
              </div>
            </div>

            {/* Availability */}
            <div className="bg-purple-950 border border-purple-800 rounded-2xl p-5">
              <div className="flex items-center gap-2 mb-3">
                <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></span>
                <span className="text-green-400 text-sm font-semibold">Available for opportunities</span>
              </div>
              <p className="text-gray-400 text-sm leading-relaxed">
                Currently seeking internships in <span className="text-purple-300">Data Science</span>, <span className="text-purple-300">Machine Learning</span>, or <span className="text-purple-300">Data Analytics</span>.
              </p>
              <p className="text-gray-500 text-xs mt-3">📍 Phnom Penh, Cambodia • Open to remote</p>
            </div>

          </div>
        </div>

        {/* FAQ */}
        <div className="mt-16">
          <h2 className="text-2xl font-bold text-white mb-6 text-center">Frequently Asked <span className="text-purple-400">Questions</span></h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              { q: 'What type of projects are you interested in?', a: 'I love working on machine learning, data visualization, NLP, and predictive analytics — especially projects with real-world impact in healthcare, education, or social good.' },
              { q: 'Are you available for internships?', a: 'Yes! I am actively seeking internship opportunities in data science and machine learning. I am eager to apply my skills in a practical setting.' },
              { q: 'What tools and languages do you use?', a: 'Mainly Python, R, and SQL for data work. For web, I use React and TailwindCSS. I also work with Pandas, Scikit-learn, and TensorFlow.' },
              { q: 'Are you open to remote opportunities?', a: 'Absolutely! I am based in Phnom Penh, Cambodia but open to remote internships and collaborations globally.' },
            ].map((faq) => (
              <div key={faq.q} className="bg-gray-900 border border-purple-950 rounded-2xl p-5">
                <h3 className="text-white font-semibold text-sm mb-2">{faq.q}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  )
}

export default Contact