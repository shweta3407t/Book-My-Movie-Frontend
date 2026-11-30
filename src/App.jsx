import React from 'react'
import Nevbar from './component/Nevbar'
import DisplayMovie from './Page/DisplayMovie'
import { Route, Routes } from 'react-router-dom'

const App = () => {


  return (
    <div >
      <Nevbar/>

      <main className="pt-22" >
        <Routes>
          <Route path='/' element={<DisplayMovie />} />
        </Routes>

      </main>

    </div>
  )
}

export default App