import { useState, useEffect } from 'react'

import './App.css'

function App() {
  const [message, setMessage] = useState('');
  useEffect(() => {
    fetch('/api/hello')
      .then(response => response.json())
      .then(data => setMessage(data.message))
      .catch(error => console.error('Error fetching message:', error));
  }, []);
  return (
    <div className="App">
      <h1 className='text-2xl font-bold p-4'>{message || 'Loading...'}</h1>
    </div>
  )
}

export default App
