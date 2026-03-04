import './Dashboard.css'
import Portal from './Portal'

function Dashboard({ user, onLogout }) {
  return <Portal user={user} onLogout={onLogout} />
}

export default Dashboard
