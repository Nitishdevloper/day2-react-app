import 'bootstrap/dist/css/bootstrap.min.css'
import './App.css'

import Dashboard from './components/Dashboard'
import LightSwitch from './components/LightSwitch'
import Counter from './components/Counter'
import SearchBar from './components/SearchBar'
import SecretMessage from './components/SecretMessage'
import TodoList from './components/TodoList'
import FocusForm from './components/FocusForm'

function App() {
  return (
    <div className="demo">
      {/* Bootstrap Navbar Dashboard */}
      <Dashboard />

      {/* Page Content */}
      <div className="container mt-4">
        <h1>Day 2 React Project</h1>
        <LightSwitch />
        <Counter />
        <SearchBar />
        <SecretMessage />
        <TodoList />
        <FocusForm />
      </div>
    </div>
  )
}

export default App
