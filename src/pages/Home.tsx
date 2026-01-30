import { useNavigate } from 'react-router-dom'
import { logout } from '../services/authService'

function Home() {
  const navigate = useNavigate()

  const handleLogout = async () => {
    try {
      await logout()
      navigate('/login')
    } catch (error) {
      console.error('Logout navigation error:', error)
      navigate('/login')
    }
  }

  return (
    <div className="container mt-5">
      <nav className="navbar navbar-expand-lg navbar-light bg-light mb-4">
        <div className="container-fluid">
          <span className="navbar-brand mb-0 h1">Home App</span>
          <button
            className="btn btn-outline-danger"
            onClick={handleLogout}
          >
            Logout
          </button>
        </div>
      </nav>

      <div className="row">
        <div className="col-md-8">
          <h1>Welcome!</h1>
          <p className="lead">You have successfully logged in.</p>

          <div className="card mt-4">
            <div className="card-body">
              <h5 className="card-title">Getting Started</h5>
              <p className="card-text">
                This is your landing page. You can add your main content here.
              </p>
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card">
            <div className="card-header">
              <h5 className="card-title mb-0">Quick Stats</h5>
            </div>
            <div className="card-body">
              <p className="text-muted">Add your dashboard stats here</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Home
