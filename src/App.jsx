import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

const Card = ( {title} ) => {
  return (
    <div style={{
      width: "900px",
      border: "1px solid #4b5362",
      padding: "20px",
      margin: "10px",
      backgroundColor: "#31363f",
      borderRadius: "15 px",
      minHeight: "100px"
    }}>
      <h2>{title}</h2>
    </div>
  )
}


const App = () => {
  return (
  <div className='class-container'>
    
      <Card title={"Star Wars"}></Card>
      <Card title={"Avatar: The Last Air Bender"}></Card>
      <Card title={"Welcome To Demon School Iruma-Kun"}></Card>
  </div>
  
  )
}

export default App
