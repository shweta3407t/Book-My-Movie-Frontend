import React from 'react'
import Nevbar from './component/Nevbar'
import DisplayMovie from './Page/DisplayMovie'
import { Route, Routes } from 'react-router-dom'
import SearchResponse from './Page/SearchResponse'

const App = () => {


  return (
    <div >
      <Nevbar/>

      <main className="pt-22" >
        <Routes>
          <Route path='/' element={<DisplayMovie />} />
          <Route path='/searchResponsePage' element={<SearchResponse />}/>
        </Routes>

      </main>

    </div>
  )
}

export default App