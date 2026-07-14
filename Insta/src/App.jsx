import React from 'react'
import Sidebar from './Sidebar.jsx'
import Fead from './Fead.jsx'
import Suggestion from './Suggestion.jsx'

function App() {
  return (
    <div className="d-flex vh-100">
      <div className="w-20"><Sidebar /></div>
      <div className="w-50"><Fead/></div>
      <div className="w-30"><Suggestion></Suggestion></div>
    </div>
  )
}

export default App