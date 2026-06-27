import RightSideBar from "@/components/homepage/news/RightSideBar";
import { getNewsDetailsById } from "@/lib/data";
import Image from "next/image";
import Link from "next/link";
import React from "react";
import { GoArrowLeft } from "react-icons/go";

export const generateMetadata = async({params}) => {
  const { id } = await params;
  console.log(id, "params")
  const news = await getNewsDetailsById(id);
  console.log(news, "news");

  return{
    title: news.title,
    description: news.details,
  };
}

const NewsdetailsPage = async ({ params }) => {
  const { id } = await params;
  // console.log(id, "params");

  const news = await getNewsDetailsById(id);
  // console.log(news, "news");
  return (
    <div>
      <div className="container mx-auto grid grid-cols-12 gap-5">
        <div className="col-span-9">
          <h2>Dragon News</h2>
          <div className="card bg-base-100 shadow-sm rounded-xl">

            <div className="card-body p-5">
              {/* author section */}

              <h2 className="card-title text-xl">{news?.title}</h2>

              <figure>
                <Image
                  src={news?.image_url}
                  alt={news?.title}
                  width={800}
                  height={450}
                />
              </figure>
              <p className="">{news?.details}</p>

              <div className="flex items-center my-3">

                <Link href={`/category/${news?.category_id}`}>
                  <button className="btn bg-red-600 text-white"> <GoArrowLeft /> All news in this category</button>
                </Link>
              </div>
            </div>
          </div>
        </div>
        <div className="col-span-3">
          <RightSideBar></RightSideBar>
        </div>
      </div>
    </div>
  );
};

export default NewsdetailsPage;
