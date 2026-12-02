import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom';

const AdMovie = ({ name, dateTime, thumbnailUrl, language, id }) => {




  const [imageSrc, setImageSrc] = useState(null);
  const navigate = useNavigate();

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



  const navigateToMovieInfoPage = (movie ) => {
      const movieData = { id, name, dateTime, thumbnailUrl, language };
    navigate('/movieInfo', { state: { movie : movieData} })
  }



  return (
    <div className='p-4  '>
      <div className=' h-90 w-300  rounded-t-2xl ' onClick={navigateToMovieInfoPage}>

        {imageSrc ?
          (<img
            src={imageSrc}
            alt={name}
            className="h-80 w-full rounded-2xl object-cover"
          />) : (<div className="flex h-80 w-full items-center justify-center rounded-2xl bg-gray-200 text-gray-500">
            Loading...
          </div>)}

        {/* <img src={imageSrc} className=" relative rounded-t-2xl rounded-2xl   h-90 w-300  bg-cover bg-center bg-no-repeat" /> */}
        {/* <div className='  w-50 overflow-hidden text-ellipsis text-[22px] font-extrabold'>{name}</div>
        <div className='  text-[20px]  font-light'>{language}</div>
        <div className=' text-[16px]  font-light'>{dateTime}</div> */}

      </div>
    </div>
  )
}

export default AdMovie
