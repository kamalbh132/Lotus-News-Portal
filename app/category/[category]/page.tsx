import React from "react";
import NewsCard from "@/components/NewsCard";
import { prisma } from "@/lib/prisma";

interface Props {
  params: Promise<{ category: string }>;
}

const CategoryPage = async (props: Props) => {
  const params = await props.params;
  const categoryRaw = params.category;
  const category = decodeURIComponent(categoryRaw).toLowerCase();

  const newsList = await prisma.news.findMany({
    where: {
      category: {
        equals: category,
        mode: "insensitive",
      },
    },
    orderBy: {
      createdAt: "desc",
    },
  });

  return (
    <div className="p-4 max-w-7xl mx-auto">
      <h1 className="text-2xl font-bold mb-6 border-b pb-2 uppercase text-red-600">
        {category} News
      </h1>

      {newsList.length === 0 ? (
        <div className="text-center py-10 text-gray-500">
          <p className="text-lg">No news found for this category.</p>
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {newsList.map((news) => (
            <NewsCard key={news.id} news={news} />
          ))}
        </div>
      )}
    </div>
  );
};

export default CategoryPage;