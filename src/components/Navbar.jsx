import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'

function Navbar() {
  const [open, setOpen] = useState(false)
  const location = useLocation()

  const links = [
    { name: 'Home', path: '/' },
    { name: 'Resume', path: '/resume' },
    { name: 'Projects', path: '/projects' },
    { name: 'Contact', path: '/contact' },
  ]

  return (
    <nav className="fixed top-0 w-full z-50 bg-gray-950/90 backdrop-blur border-b border-purple-900 px-6 py-4 flex justify-between items-center">
      <Link to="/" className="text-xl font-bold text-purple-400">Chhen Seoklai</Link>

      {/* Desktop Links */}
      <ul className="hidden md:flex gap-8 text-sm font-medium">
        {links.map((link) => (
          <li key={link.name}>
            <Link
              to={link.path}
              className={`transition hover:text-purple-400 ${location.pathname === link.path ? 'text-purple-400 font-semibold' : 'text-gray-300'}`}>
              {link.name}
            </Link>
          </li>
        ))}
      </ul>

      {/* Mobile Button */}
      <button className="md:hidden text-purple-400 text-2xl" onClick={() => setOpen(!open)}>☰</button>

      {/* Mobile Menu */}
      {open && (
        <ul className="absolute top-16 left-0 w-full bg-gray-950 flex flex-col items-center gap-6 py-6 md:hidden border-b border-purple-900">
          {links.map((link) => (
            <li key={link.name}>
              <Link
                to={link.path}
                className="text-gray-300 hover:text-purple-400 transition"
                onClick={() => setOpen(false)}>
                {link.name}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </nav>
  )
}

export default Navbar