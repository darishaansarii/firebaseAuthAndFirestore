import { useState } from 'react'
import { Route, Routes } from 'react-router-dom'
import { SignUpNlogIn } from './Screens/SignUpNlogIn'
import { DatabaseScreens } from './Screens/DatabaseScreens'

function App() {

  return (
    <>
      <Routes>
        <Route path="/" element={<SignUpNlogIn />} />
        <Route path="/databasescreens" element={<DatabaseScreens />} />
      </Routes>
    </>
  )
}

export default App
