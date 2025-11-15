import React from 'react'
import { useSelector } from 'react-redux';
import Login from './components/Login';
import Home from './components/Home';
import SignIn from './components/SingIn';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import './App.css'

function App() {
  const { token, user } = useSelector(state => state.auth);

  return (
    <Router>
      <Routes>
        <Route path='/' element={token ? <Home token={token} user={user} /> : <Navigate to="/login" />} />
        <Route path='/login' element={!token ? <Login /> : <Navigate to="/" />} />
        <Route path='/signin' element={!token ? <SignIn /> : <Navigate to="/" />} />
      </Routes>
    </Router>
  )
}

export default App