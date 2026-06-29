import React from 'react'
import UserContextProvider from './context/UserContextProvider'
import Login from './components/Login'
import Profile from './components/Profile'

function App() {
  return (
    <UserContextProvider>
      <div>
        Use Context
      </div>
      <Login />
      <Profile />
    </UserContextProvider>
  )
}

export default App
