import React from 'react'
import './App.css'
import { Button } from './components/Button'
import { Input } from './components/Input'

function App(){
  return <div className='h-screen bg-blue-700'>
     <Button disabled={true}>Signup</Button>
     <Input type="text" placeholder={"Username"}></Input>
  </div>
}
export default App
