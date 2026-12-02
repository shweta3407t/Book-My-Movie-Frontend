import axios from 'axios';
import React from 'react'
import { useLocation, useNavigate } from 'react-router-dom';

const BookTicket = () => {

     const location = useLocation();
    const navigate =  useNavigate();

    const numberOfSeat = location.state?.numberOfSeat;
    const movieDateTime = location.state?.movieDateTime;


    try{
        const url =  `http://localhost:8080/api/movie/seat/booking`;
        const response = await axios.get(url , {
           param :  {
            movieDateTime :movieDateTime 

           }
        })
    }

  return (


    <div>
       
    </div>
  )
}

export default BookTicket
