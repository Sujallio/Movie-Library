import React from 'react'
import { useWatchlist } from '../context/WatchlistContext'
import MovieGrid from '../components/MovieGrid'


export default function Watchlist(){
const { watchlist } = useWatchlist()
return (
<div>
<h2 className="text-xl font-semibold mb-4">Your Watchlist</h2>
<MovieGrid movies={watchlist} />
</div>
)
}