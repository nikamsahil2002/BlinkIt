import { useState } from 'react'
import './App.css'
import { Outlet } from 'react-router-dom'
import Header from './components/Header.jsx'
import Footer from './components/Footer'
import UserProfile from './components/UserProfile.jsx'

function App() {
  const [showUserProfile, setShowUserProfile] = useState(false);

  return (
    <>
      <Header setShowUserProfile={setShowUserProfile}/>
      { showUserProfile && <UserProfile setShowUserProfile={setShowUserProfile} />}
      <main className="min-h-[80vh] pt-20">
        <Outlet />
      </main>
      <Footer />
    </>
  )
}

export default App
