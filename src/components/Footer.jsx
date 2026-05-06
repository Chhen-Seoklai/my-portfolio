import { Link } from 'react-router-dom'

function Footer() {
  return (
    <footer className="bg-gray-900 border-t border-purple-900 px-8 py-12 mt-20">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10">

        {/* Brand */}
        <div>
          <h3 className="text-purple-400 font-bold text-lg mb-2">CHHEN SEOKLAI</h3>
          <p className="text-gray-400 text-sm">Student passionate about web development and building cool things.</p>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-white font-semibold mb-3">Quick Links</h4>
          <ul className="flex flex-col gap-2 text-sm text-gray-400">
            {['/', '/resume', '/projects', '/contact'].map((path, i) => (
              <li key={path}>
                <Link to={path} className="hover:text-purple-400 transition">
                  {['Home', 'Resume', 'Projects', 'Contact'][i]}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Connect */}
        <div>
          <h4 className="text-white font-semibold mb-3">Connect</h4>
          <ul className="flex flex-col gap-2 text-sm text-gray-400">
            <li><a href="https://github.com" target="_blank" className="hover:text-purple-400 transition">GitHub</a></li>
            <li><a href="https://linkedin.com" target="_blank" className="hover:text-purple-400 transition">LinkedIn</a></li>
            <li><a href="mailto:you@email.com" className="hover:text-purple-400 transition">Email</a></li>
          </ul>
        </div>

      </div>
      <div className="text-center text-gray-600 text-sm mt-10">
        © 2025 CHHEN SEOKLAI. All rights reserved.
      </div>
    </footer>
  )
}

export default Footer