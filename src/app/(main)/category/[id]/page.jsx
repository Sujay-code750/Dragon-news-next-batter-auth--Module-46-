import LeftSideBar from "@/components/homepage/news/LeftSideBar";
import NewsCard from "@/components/homepage/news/NewsCard";
import RightSideBar from "@/components/homepage/news/RightSideBar";
import { getCategories, getNewsByCategories } from "@/lib/data";
import React from "react";

const NewsCategoryPage = async ({ params }) => {
  const { id } = await params;
  console.log(id, "paramsRes");

  const categories = await getCategories();
  //   console.log(categories, 'categories');
  const news = await getNewsByCategories(id);

  return (
    <div>
      <div className="container mx-auto grid grid-cols-12 gap-5">
        {/* All Category news SideBar */}
        <div className="col-span-3">
          <LeftSideBar categories={categories} activeId={id}></LeftSideBar>
        </div>
        {/* main News */}
        <div className="col-span-6">
          <h2 className="font-semibold text-xl text-[#808080] py-4">All news</h2>
          <div className="space-y-5">
            {news.length > 0 ? (
              news.map((n) => {
                return <NewsCard key={n._id} news={n}></NewsCard>;
              }) 
            ) : (
              <h2 className="text-xl">No News Found.......!</h2>
            )}
          </div>
        </div>

        {/* Social icons */}
        <div className="col-span-3">
          <RightSideBar></RightSideBar>
        </div>
      </div>
    </div>
  );
};

export default NewsCategoryPage;
