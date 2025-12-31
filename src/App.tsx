import './App.css'
import { AppProvider } from './core/providers/app/AppProvider'
import { Outlet } from 'react-router-dom'
import { ToastContainer } from 'react-toastify'

function App() {
  return (
    <>
      <AppProvider>
        <Outlet />
        <ToastContainer />
      </AppProvider>
    </>
  )
}

export default App
