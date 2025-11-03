import { useState, useEffect } from 'react'

function ApiData() {
  const [data, setData] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [query, setQuery] = useState('')

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/posts')
      .then(res => res.json())
      .then(json => {
        setData(json)
        setLoading(false)
      })
      .catch(err => {
        setError(err)
        setLoading(false)
      })
  }, [])

  const filteredData = data.filter(item =>
    item.title.toLowerCase().includes(query.toLowerCase())
  )

  if (loading) return <p>Loading...</p>
  if (error) return <p>Error loading data!</p>

  return (
    <div>
      <h2 className="text-2xl font-bold mb-4">API Data</h2>
      <input
        type="text"
        placeholder="Search by title..."
        value={query}
        onChange={e => setQuery(e.target.value)}
        className="border p-2 mb-4 w-full rounded"
      />

      <ul className="space-y-2">
        {filteredData.map(item => (
          <li key={item.id} className="p-2 border rounded hover:bg-gray-100 dark:hover:bg-gray-700">
            <h3 className="font-semibold">{item.title}</h3>
            <p>{item.body}</p>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default ApiData
