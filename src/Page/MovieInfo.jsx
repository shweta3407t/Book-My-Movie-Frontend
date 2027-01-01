import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'

const MovieInfo = () => {

    const location = useLocation();
    const navigate = useNavigate();

    const movieData = location.state?.movie;
    const thumbnailUrl = movieData.thumbnailUrl;
    const id = movieData.id;
    const rating = movieData.rating;


    const [imageSrc, setImageSrc] = useState(null);

    useEffect(() => {
        let objectUrl = null;
        const fetchImage = async () => {
            try {
                const url = `http://localhost:8080/api/movie/posterThumbnail`;
                const response = await axios.get(url, {
                    params: {
                        thumbnailUrl: thumbnailUrl
                    }, responseType: 'blob'
                });
                setImageSrc(URL.createObjectURL(response.data));
            } catch (e) {
                console.error("error fetching data : " + e)
            }
        }
        fetchImage();
        // Cleanup to prevent memory leaks
        return () => {
            if (objectUrl) {
                URL.revokeObjectURL(objectUrl);
            }
        };
    }, [thumbnailUrl]);


    let input;
    const navigateToDisplaySeats = (e) => {
        e.stopPropagation()

        input = prompt("how may seats");
        console.log("prompt")
        if (input === null) return;
        const numberOfSeat = Number(input);

        if (!numberOfSeat || numberOfSeat < 1) {
            navigateToDisplaySeats(e)
            return;
        }
        navigate('/displaySeats', { state: { numberOfSeat: numberOfSeat, id: id } })
    }


    const navigetToManageRating = () => {
        navigate('/manageRating', { state: { id: id, rating: rating } })
    }



    return (
        <div >
            {/* image */}
            <div className='bg-mauve-800  h-120 mt-10 flex flex-row  justify-center items-center ' >
                <div className='h-100 w-65  '>
                    <img src={imageSrc} className=' h-full w-full rounded-3xl ' />
                </div >

                {/* info */}
                <div className='h-100 w-230  bg-inherit bg-clip-text text-white flex flex-col p-7 text-2xl justify-between'>
                    {/* //name */}
                    <div className='  font-extrabold text-5xl  '>{movieData.name}</div>

                    {/* rating */}
                    <div className='   h-20 w-120 border-2 border-white flex justify-between rounded-2xl bg-black  p-4'>
                        <div className='flex flex-row gap-5'>
                            <i className="ri-star-fill text-red-600 text-4xl" ></i>
                            <div className='pt-1'>{rating}</div>
                        </div>
                        <div className='h-10 w-30 rounded-lg border-2 text-center p-1 border-white bg-gray-700 text-white 
                         text-[20px]' onClick={navigetToManageRating}>rate now</div>
                    </div>

                    {/* date */}
                    <div className='  rounded-[5px] text-whit '> date : {movieData.dateTime}</div>

                    {/* language */}
                    <div className=' leading-relaxed box-decoration-clone  rounded-[5px] min-inline-80 inline-block  bg-white/70
                      '> language : {movieData.language}</div>
                    <div className='bg-red-600 rounded-[11px]   pt-3    h-15 w-60 text-center '>
                        <button type='button' onClick={(e) => navigateToDisplaySeats(e)}
                        >Book ticket</button>
                    </div>

                </div>


                <div className='  inset-0 bg-white/70  mt-2  h-10 w-25 rounded-[5px] border-white 
                border-2 text-black text-2xl  items-start'>
                    <i className="ri-share-line"></i>
                    Share</div>
            </div>
        </div>
    )
}

export default MovieInfo
