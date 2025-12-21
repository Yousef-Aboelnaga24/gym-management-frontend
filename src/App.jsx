import React from 'react'
import { FaDumbbell } from 'react-icons/fa';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import './App.css'

function App() {
  return (
    <>
      <FaDumbbell size={60} color='#66ff66' />
      <h1 className='text-primary'>
        Start Project With
        <code>Farha</code>
        <code>Fatma</code>
      </h1>
    </>
  )
}

export default App
