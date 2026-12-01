import React, { useEffect, useState } from 'react'
import Movie from '../component/Movie'
import axios from 'axios';
import AdMovie from '../component/AdMovie';

const DisplayMovie = () => {

  const size = 20;

  // 1. Initialize as numbers (0), not arrays ([0])
  const [currentPage, setCurrentPage] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [hasPrevious, setHasPrevious] = useState(false);
  const [hasNext, setHasNext] = useState(false)
  const [isLoading, setIsLoading] = useState(true);
  const [data, setData] = useState([]);


  useEffect(() => {
    const displayImage = async (page) => {

      try {
        setIsLoading(true)
        const url = `http://localhost:8080/api/movie/search/all`;

        const response = await axios.get(url, {
          params: {
            page: page,
            size: size
          }
        });

        const imageResponse = response.data;
        setData(imageResponse.Movies);
        // setCurrentPage(data.currentPage);
        // setTotalPages(data.totalPages);
        // setHasNext(data.hasNext);
        // setHasPrevious(data.hasPrevious);

      } catch (e) {
        console.error("Error fetching data:", e);
      }
      finally {
        setIsLoading(false);
      }
    };

    displayImage(currentPage);

  }, [currentPage])


  // const handleNextPage = () => {

  //   if (currentPage < totalPages - 1 || hasNext) {
  //     setCurrentPage((prev) => prev + 1)
  //   }
  // }

  // const handlePrevPage = () => {
  //   if (currentPage > totalPages - 1 || hasPrevious) {
  //     setCurrentPage((prev) => prev + 1)
  //   }
  // }

  // const handlePageClick = (pageNumber) => {
  //   setCurrentPage(pageNumber - 1)
  // }

  // const pages = Array.from({ length: totalPages }, (_, i) => i + 1)


  if (isLoading) return <p className='text-blue-700 text-5xl'>Loading. Image ..</p>;

  return (
    <div >
      {/* movie in row  */}

      <div className=' flex flex-row overflow-y-auto  '>
        {data.map((singleMovie) => (

          <AdMovie name={singleMovie.name}
            dateTime={singleMovie.movieDataTime}
            thumbnailUrl={singleMovie.posterThumbnailUrl}
            language={singleMovie.language}
            key={singleMovie.id}

          />
        ))}

      </div>

      {/* movie col */}
      <div className='flex flex-col pl-50 pr-50  mt-5  align-bottom  '>

        <div className='font-extrabold pl-4 text-[30px] '>Recommended Movies</div>
        <div className='flex flex-wrap  '> 
          {
            data.map((singleMovie) => (

              <Movie name={singleMovie.name}
                dateTime={singleMovie.movieDataTime}
                thumbnailUrl={singleMovie.posterThumbnailUrl}
                language={singleMovie.language}
                key={singleMovie.id}

              />
            ))}

        </div>
      </div>



    </div>
  )
}

export default DisplayMovie  