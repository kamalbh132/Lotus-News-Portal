import { prisma } from "@/lib/prisma";
import React from "react";

interface Props {
  params: Promise<{ id: string }>;
}

const NewsDetailPage = async (props: Props) => {
  const params = await props.params;
  const news = await prisma.news.findUnique({
    where: { id: params.id },
  });

  if (!news) return <p className="p-10 text-center">News not found</p>;

  return (
    <div className="p-6 max-w-4xl mx-auto bg-white shadow-lg mt-6 rounded-lg">
      {news.imageUrl && (
        <img
          src={news.imageUrl}
          alt={news.title}
          className="w-full h-80 object-cover rounded mb-6"
        />
      )}
      <h1 className="text-4xl font-bold mb-3 text-gray-900">{news.title}</h1>
      <div className="flex items-center text-gray-500 text-sm mb-6 pb-4 border-b">
        <span className="bg-red-100 text-red-600 px-2 py-1 rounded font-semibold uppercase mr-3">
          {news.category}
        </span>
        <span>{new Date(news.createdAt).toDateString()}</span>
      </div>
      <div className="text-lg text-gray-800 leading-relaxed whitespace-pre-line">
        {news.description}
      </div>
    </div>
  );
};

export default NewsDetailPage;