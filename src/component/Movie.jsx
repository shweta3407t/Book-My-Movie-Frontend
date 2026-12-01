import axios from 'axios'
import React, { useEffect, useState } from 'react'

const Movie = ({ name, dateTime, thumbnailUrl, language, id }) => {

  const [imageSrc, setImageSrc] = useState(null);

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

  useEffect(() => {
    fetchImage();
  }, [thumbnailUrl])

  return (
    <div className='p-4  '>
      <div className='h-90 w-50  rounded-t-2xl '>
        <img src={imageSrc} className="m-3\  relative rounded-t-2xl rounded-2xl  h-4/5  bg-cover bg-center bg-no-repeat" />
        <div className='  w-50 overflow-hidden text-ellipsis text-[16px] font-extrabold'>{name}</div>
        <div className='  text-[15px]  font-light'>{language}</div>
        <div className=' text-[14px]  font-light'>{dateTime}</div>

      </div>
    </div>
  )
}

export default Movie
