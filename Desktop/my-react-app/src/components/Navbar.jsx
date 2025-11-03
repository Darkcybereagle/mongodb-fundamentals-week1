import { Link } from 'react-router-dom'

function Navbar() {
  return (
    <nav className="bg-blue-600 text-white shadow-lg">
      <div className="container mx-auto px-4 py-3 flex justify-between items-center">
        <h1 className="text-xl font-bold">My React App</h1>
        <div className="space-x-4">
          <Link to="/" className="hover:text-gray-200">Home</Link>
          <Link to="/tasks" className="hover:text-gray-200">Tasks</Link>
          <Link to="/api" className="hover:text-gray-200">API Data</Link>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
