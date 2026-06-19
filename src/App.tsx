import './App.css'
import { NotFoundPage } from './components/NotFoundPage'
import { EmployeesPage } from './pages/EmployeesPage'

function App() {
  const currentPath = window.location.pathname
  const isKnownRoute = currentPath === '/' || currentPath === '/employees'

  return isKnownRoute ? <EmployeesPage /> : <NotFoundPage />
}

export default App
