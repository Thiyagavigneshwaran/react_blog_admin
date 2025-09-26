import React from 'react'
import { Link, useLocation } from 'react-router-dom'

const navItems = [
  ['Home','/'],
  ['About Us','/about'],
  ['Programs','/programs'],
  ['Curriculum','/curriculum'],
  ['Media','/media'],
  ['Blog','/blog'],
  ['Contact','/contact'],
]

export default function Header(){
  const loc = useLocation()
  return (
    <header className="bg-white shadow-sm sticky top-0 z-30">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <Link to="/" className="flex items-center">
          <img src="/generated-image.png" alt="TIME Kids Logo" style={{ height: 60 }} />

        </Link>
        <nav className="space-x-4 hidden md:block">
          {navItems.map(([label, to])=>(
            <Link key={to} to={to} className={`px-3 py-2 rounded ${loc.pathname===to ? 'bg-gray-100' : 'hover:bg-gray-50'}`}>{label}</Link>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <Link to="/login" className="text-sm px-3 py-2 border rounded">Admin</Link>
          <Link to="/join" className="px-5 py-2 rounded bg-red-600 text-white font-semibold flex items-center">
            Join Us <span className="ml-2">&#8594;</span>
          </Link>
        </div>
      </div>
    </header>
  )
}
