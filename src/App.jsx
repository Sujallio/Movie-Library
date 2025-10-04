import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import Watchlist from './pages/Watchlist'
import Header from './components/Header'


export default function App(){
return (
<div className="min-h-screen bg-gray-100">
<Header />
<main className="p-4 max-w-6xl mx-auto">
<Routes>
<Route path="/" element={<Home/>} />
<Route path="/watchlist" element={<Watchlist/>} />
</Routes>
</main>
</div>
)
}

