
import './App.css'

function App() {
  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      alignItems: 'center',
      backgroundColor: '#0f172a',
      color: 'white',
      fontFamily: 'Arial'
    }}>
      <h1 style={{ fontSize: '42px' }}>
        My First Deployment 🚀
      </h1>

      <h2 style={{ color: '#38bdf8' }}>
        Welcome to My Website!
      </h2>

      <p>
        Successfully deployed using React and Vercel.
      </p>

      <button style={{
        padding: '12px 25px',
        backgroundColor: '#2563eb',
        color: 'white',
        border: 'none',
        borderRadius: '8px',
        cursor: 'pointer',
        marginTop: '15px'
      }}>
        Deployment Successful!
      </button>
    </div>
  )
}

export default App
