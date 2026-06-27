import Link from 'next/link';
import React from 'react';

const LeftSideBar = ({categories, activeId}) => {
    return (
        <div>
            <h2 className="font-semibold text-xl text-[#808080] py-4">
            All Categories
          </h2>
          <ul className="flex flex-col">
            {
            categories.news_category.map(category =>{
              return <li key={category.category_id} className={`${activeId === category.category_id && "bg-[#e7e7e7]"} text-lg text-[#403f3f] rounded-md font-semibold `}>
                <Link href={`/category/${category.category_id}`} className='block px-10 py-4'>
                {category.category_name}</Link>
                </li>
            })
          }
          </ul>
        </div>
    );
};

export default LeftSideBar;