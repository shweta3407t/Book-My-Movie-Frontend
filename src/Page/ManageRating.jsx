import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom';

const ManageRating = () => {

    const location = useLocation();
    const id = location.state?.id;
    const navigate = useNavigate();

    const [ratingResponse, setRatingResponse] = useState();

    const [selectedStar, setSelectedStar] = useState(0);


    const [isSubmitting, setIsSubmitting] = useState(false);

    useEffect = ( () => {
         const updateMovieRating = async () => {
        navigate("/greetingPage" )
        try {

            if (!selectedStar || !id || isSubmitting) return;
            setIsSubmitting(true);
            const url = `http://localhost:8080/api/movie/updateRating`;

            const response = await axios.put(url, null, {
                params: {
                    selectedStar: selectedStar,
                    id: id
                }
            });
            setRatingResponse(response.data);
            console.log("rating  response :" + ratingResponse)
        } catch (e) {
            console.error("Error fetching data:", e);
        } finally {
            setIsSubmitting(false);
        }
    }

    updateMovieRating();

    }, [selectedStar])


    const handleToggle = (starNumber) => {
        setSelectedStar(starNumber)
    }



    return (

        <div className='flex  justify-center pt-20   '>

            <div className=' h-170 w-120 bg-white rounded-2xl justify-around flex   flex-col  shadow-2xl'>



                <div className='h-15 w-40 bg-blue-800 text-white text-2xl ml-40 font-extrabold rounded-4xl text-center pt-3'>RATE US</div>

                <div className='flex flex-col'>
                    <div className=' text-5xl text-gray-500 h-20 text-center pt-4   '>Overall Rating </div>


                    <div className='h-30 w-30    ml-40 text-9xl text-center'>{ratingResponse}</div>

                </div>


                <div>
                    <div className="text-7xl h-25 w-100 ml-10 flex flex-row tracking-normal justify-between pt-4">
                        {[1, 2, 3, 4, 5].map((star) => (
                            <i
                                key={star}
                                onClick={() => handleToggle(star)}
                                className={`cursor-pointer ${star <= selectedStar
                                    ? "ri-star-fill text-amber-500"
                                    : "ri-star-line text-gray-300"
                                    }`}
                            ></i>
                        ))}
                    </div>
                    <div className='text-red-600 text-2xl underline text-center' onClick={() => { handleToggle(0) }}>Clear rating</div>
                </div>

                {/* <div className='h-15 pt-2.5 ml-20 rounded-4xl  w-80 font-medium bg-black text-white text-3xl text-center 
                ' onClick={() => { updateMovieRating() }
                }>submit</div> */}


                <button
                    type="button"
                    disabled={!selectedStar || isSubmitting}
                    onClick={updateMovieRating}
                    className="w-full py-3 rounded-full font-medium bg-black text-white text-2xl cursor-pointer disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
                >
                    {isSubmitting ? "Submitting..." : "Submit"}
                </button>

            </div>

        </div>
    )
}

export default ManageRating
