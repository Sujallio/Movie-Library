import React from 'react'
import MovieCard from './MovieCard'


export default function MovieGrid({movies}){
if(!movies || movies.length === 0) return <div className="text-center text-gray-500">No movies found.</div>
return (
<div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
{movies.map(m => (
<MovieCard key={m.id} movie={m} />
))}
</div>
)
}