import React, { useMemo, useState, useEffect } from 'react';
import ShopPostCard from './ShopPostCard';
import { type ShopPost } from './types';

interface ShopMasonryGridProps {
  posts: ShopPost[];
  onPostClick?: (post: ShopPost) => void;
  onProductClick?: (post: ShopPost) => void;
  onBrandClick?: (post: ShopPost) => void;
}

const ShopMasonryGrid: React.FC<ShopMasonryGridProps> = ({
  posts,
  onPostClick,
  onProductClick,
  onBrandClick,
}) => {
  const [columns, setColumns] = useState(2);

  // Responsive column count
  useEffect(() => {
    const updateColumns = () => {
      if (window.innerWidth >= 1024) setColumns(4);
      else if (window.innerWidth >= 768) setColumns(3);
      else setColumns(2);
    };

    updateColumns();
    window.addEventListener('resize', updateColumns);
    return () => window.removeEventListener('resize', updateColumns);
  }, []);

  // Split posts into columns
  const columnData = useMemo(() => {
    const result: ShopPost[][] = Array.from({ length: columns }, () => []);
    posts.forEach((post, index) => {
      result[index % columns].push(post);
    });
    return result;
  }, [posts, columns]);

  if (posts.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center px-6">
        <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4 text-gray-400">
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" />
            <line x1="3" y1="6" x2="21" y2="6" />
            <path d="M16 10a4 4 0 0 1-8 0" />
          </svg>
        </div>
        <h3 className="text-lg font-bold text-gray-900">No shoppable posts available</h3>
        <p className="text-gray-500 mt-2">Explore brands to start shopping</p>
      </div>
    );
  }

  return (
    <div className="flex gap-4 p-4 max-w-7xl mx-auto">
      {columnData.map((columnPosts, colIndex) => (
        <div key={colIndex} className="flex-1 flex flex-col gap-4">
          {columnPosts.map((post) => (
            <ShopPostCard
              key={post.id}
              post={post}
              onPostClick={onPostClick}
              onProductClick={onProductClick}
              onBrandClick={onBrandClick}
            />
          ))}
        </div>
      ))}
    </div>
  );
};

export default ShopMasonryGrid;
