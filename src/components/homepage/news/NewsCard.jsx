import Image from 'next/image';
import Link from 'next/link';
import React from 'react';
import { AiTwotoneEye } from 'react-icons/ai';
import { FaStar } from 'react-icons/fa';
import { IoSaveOutline } from 'react-icons/io5';
import { TbVectorTriangle } from 'react-icons/tb';

const NewsCard = ({news}) => {

    console.log(news)
    return (
        <div>
            <div className="card bg-base-100 shadow-sm rounded-xl">

        <div className="authorDetails flex justify-between items-center p-5 bg-[#f3f3f3] rounded-t-xl">
          <div className='flex gap-3'>
          <Image src={news.author?.img} alt={news.author.name} width={50} height={50} className='rounded-full'></Image>

            <div>
              <h3 className='font-semibold'>{news.author.name}</h3>
            <p className='text-[#808080]'>{news.author.published_date}</p>
            </div>
          </div>
          <div className='flex items-center space-x-3'>
            <IoSaveOutline className='text-3xl text-[#808080]' />
            <TbVectorTriangle className='text-3xl text-[#808080]'  />
          </div>
        </div>

  <div className="card-body p-5">
    {/* author section */}
    
    <h2 className="card-title text-xl">{news.title}</h2>
  
  <figure>
    <Image
      src={news.image_url}
      alt={news.author?.name} 
      width={300}
      height={200}
      className='w-full my-3'
      />
      
  </figure>

  {/* <p className='truncate'>{news?.details}</p> */}
  <p className='line-clamp-3'>{news?.details}</p>



<div className='flex justify-between items-center my-3'>

  <div className='flex items-center gap-5'>
    <h2 className='flex items-center gap-1'>
    <FaStar className='text-xl text-yellow-500'/>
    <p>{news.rating.number}</p>

  </h2>

  <h2 className='flex items-center gap-1'>
    <AiTwotoneEye className='text-xl' />
    <p>{news.total_view}</p>

  </h2>
  </div>
  
<Link href={`/news/${news._id}`}>
      <button className='btn'>See details</button>
      </Link>
</div>

  </div>

      


  
</div>
        </div>
    );
};

export default NewsCard;