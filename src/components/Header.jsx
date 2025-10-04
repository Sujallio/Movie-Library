import React from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useWatchlist } from '../context/WatchlistContext'


export default function Header(){
const loc = useLocation()
const { watchlist } = useWatchlist()


return (
<header className="bg-white shadow">
<div className="max-w-6xl mx-auto p-4 flex items-center justify-between">
<Link to="/" className="font-bold text-xl">Movie Library</Link>
<nav className="flex items-center gap-4">
<Link to="/" className={`px-3 py-2 rounded ${loc.pathname === '/' ? 'bg-blue-600 text-white' : 'text-gray-700'}`}>Home</Link>
<Link to="/watchlist" className={`px-3 py-2 rounded ${loc.pathname === '/watchlist' ? 'bg-blue-600 text-white' : 'text-gray-700'}`}>
Watchlist ({watchlist.length})
</Link>
</nav>
</div>
</header>
)
}