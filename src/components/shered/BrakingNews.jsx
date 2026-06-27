import React from 'react';
import Marquee from 'react-fast-marquee';

const news = [
    {
        id:'1',
        title:"Breaking news: Major Event unfolds in the City",
    },
    {
        id: '2',
        title: "Breaking News: New Policy Announced by the Government",
    },
    {
        id: '3',
        title: "Breaking News: Sports team Wins Championship",
    },
]

const BrakingNews = () => {
    return (
        <div>
            <div className='container mx-auto bg-[#f3f3f3] p-4 flex justify-between items-center'>
                <button className='btn bg-red-700 text-white mr-4'>Latest</button>
                <Marquee pauseOnHover={true}>
                    {
                        news.map(n =>
                             <span key={n.id}>{n.title}</span>
                        )
                    }
                </Marquee>
            </div>
        </div>
    );
};

export default BrakingNews;