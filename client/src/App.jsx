import { Toaster } from 'react-hot-toast'
import Dashboard from './pages/Dashboard'

function App() {
  return (
    <>
      <Dashboard />
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 3000,
          style: { fontSize: '0.875rem' },
        }}
      />
    </>
  )
}

export default App
