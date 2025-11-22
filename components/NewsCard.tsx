"use client";

import React from "react";
import { useRouter } from "next/navigation";

interface News {
  id: string;
  title: string;
  description: string;
  category: string;
  imageUrl?: string | null;
  createdAt: string | Date; 
}

interface Props {
  news: News;
}

const NewsCard: React.FC<Props> = ({ news }) => {
  const router = useRouter();

  const handleClick = () => {
    router.push(`/news/${news.id}`);
  };


  const formatDate = (dateString: string | Date) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  return (
    <div
      className="group bg-white rounded-xl shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden cursor-pointer flex flex-col h-full border border-gray-100"
      onClick={handleClick}
    >
    
      <div className="relative h-52 w-full overflow-hidden bg-gray-100">
        {news.imageUrl ? (
          <img
            src={news.imageUrl}
            alt={news.title}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-gray-400">
            <span className="text-sm italic">No Image</span>
          </div>
        )}
        
        <div className="absolute top-3 left-3 bg-red-600/90 backdrop-blur-sm text-white text-[10px] font-bold px-2 py-1 rounded uppercase tracking-wider shadow-sm">
          {news.category}
        </div>
      </div>

      <div className="p-5 flex flex-col grow">
        <h2 className="font-bold text-lg text-gray-800 mb-2 leading-tight line-clamp-2 group-hover:text-red-600 transition-colors">
          {news.title}
        </h2>
        
        <p className="text-gray-500 text-sm line-clamp-3 mb-4 grow">
          {news.description}
        </p>

        <div className="mt-auto pt-3 border-t border-gray-100 flex items-center text-gray-400 text-xs font-medium">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3 mr-1.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            {formatDate(news.createdAt)}
        </div>
      </div>
    </div>
  );
};

export default NewsCard;