import React from 'react'
import Nevbar from './component/Nevbar'
import DisplayMovie from './Page/DisplayMovie'
import { Route, Routes } from 'react-router-dom'
import SearchResponse from './Page/SearchResponse'
import MovieInfo from './Page/MovieInfo'
import  DisplaySeats from './Page/DisplaySeats'
import Payment from './Page/Payment'
import PostMovie from './Page/PostMovie'
import ManageRating from './Page/ManageRating'
import GreetingPage from './Page/GreetingPage'
 

const App = () => {


  return (
    <div >
      <Nevbar/>

      <main className="pt-22" >
        <Routes>
          <Route path='/' element={<DisplayMovie />} />
          <Route path='/searchResponsePage' element={<SearchResponse />}/>
          <Route path='/movieInfo' element={<MovieInfo />}/>
          <Route path='/displaySeats' element={<DisplaySeats />}/>
          <Route path='/payment' element={<Payment />}/>
          <Route path='/postMovie' element={<PostMovie />}/>
          <Route path='/manageRating' element={<ManageRating />}/>
          <Route path='/greetingPage' element={<GreetingPage />}/>
        
         </Routes>

      </main>

    </div>
  )
}

export default App