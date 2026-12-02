import React from 'react'
import Nevbar from './component/Nevbar'
import DisplayMovie from './Page/DisplayMovie'
import { Route, Routes } from 'react-router-dom'
import SearchResponse from './Page/SearchResponse'
import MovieInfo from './Page/MovieInfo'

const App = () => {


  return (
    <div >
      <Nevbar/>

      <main className="pt-22" >
        <Routes>
          {/* <Route path='/' element={<DisplayMovie />} />
          <Route path='/searchResponsePage' element={<SearchResponse />}/> */}
          <Route path='/movieInfo' element={<MovieInfo />}/>
         </Routes>

      </main>

    </div>
  )
}

export default App