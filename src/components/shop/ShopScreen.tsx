import React, { useState } from 'react';
import TopModeSwitcher from './TopModeSwitcher';
import ShopMasonryGrid from './ShopMasonryGrid';
import { type ShopPost } from './types';
import { shopImages, appIcons } from '../ImageList';

const ShopScreen: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'categories' | 'reels' | 'discover' | 'shop'>('shop');

  // Mock Data
  const mockPosts: ShopPost[] = [
    {
      id: '1',
      image: shopImages.female[0],
      brand: {
        id: 'brand1',
        name: 'Next',
        logo: '/assets/plus_circle.svg', // Reusing an icon for brand logo placeholder
      },
      product: {
        id: 'p1',
        name: 'Summer Gown',
        image: shopImages.gowns[0],
        price: 120,
      },
    },
    {
      id: '2',
      image: shopImages.male[0],
      brand: {
        id: 'brand2',
        name: 'Urban',
        logo: '/assets/gold_check.svg',
      },
      product: {
        id: 'p2',
        name: 'Classic Shirt',
        image: shopImages.shirts[0],
        price: 85,
      },
    },
    {
      id: '3',
      image: shopImages.gowns[0],
      brand: {
        id: 'brand1',
        name: 'Next',
        logo: '/assets/plus_circle.svg',
      },
      product: {
        id: 'p3',
        name: 'Evening Gown',
        image: shopImages.female[0],
        price: 450,
      },
    },
    {
      id: '4',
      image: shopImages.shirts[0],
      brand: {
        id: 'brand3',
        name: 'Daily',
        logo: '/assets/blue_check.svg',
      },
      product: {
        id: 'p4',
        name: 'Casual Shirt',
        image: shopImages.male[0],
        price: 65,
      },
    },
    {
      id: '5',
      image: shopImages.pants[0],
      brand: {
        id: 'brand2',
        name: 'Urban',
        logo: '/assets/gold_check.svg',
      },
      product: {
        id: 'p5',
        name: 'Chino Pants',
        image: shopImages.pants[0],
        price: 95,
      },
    },
    {
      id: '6',
      image: shopImages.bags[0],
      brand: {
        id: 'brand4',
        name: 'Lux',
        logo: '/assets/pop_dots.svg',
      },
      product: {
        id: 'p6',
        name: 'Travel Bag',
        image: shopImages.bags[0],
        price: 210,
      },
    },
  ];

  const handlePostClick = (post: ShopPost) => {
    console.log('Post clicked:', post.id);
  };

  const handleProductClick = (post: ShopPost) => {
    alert(`Opening product: ${post.product.name}\nPrice: $${post.product.price}`);
  };

  const handleBrandClick = (post: ShopPost) => {
    alert(`Opening brand: ${post.brand.name}`);
  };

  return (
    <div className="bg-white pb-20">
      <TopModeSwitcher activeTab={activeTab} onTabChange={(tab) => setActiveTab(tab as any)} />
      
      <div className="mt-2">
        <ShopMasonryGrid
          posts={mockPosts}
          onPostClick={handlePostClick}
          onProductClick={handleProductClick}
          onBrandClick={handleBrandClick}
        />
      </div>

      {/* Simple Bottom Navigation Placeholder for mobile feel */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-100 px-6 py-3 flex justify-between items-center z-50 max-w-[430px] mx-auto">
        <button className="text-black">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>
        </button>
        <button className="text-gray-400">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
        </button>
        <button className="text-gray-400">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="18" height="18" x="3" y="3" rx="2"/><path d="M12 8v8"/><path d="M8 12h8"/></svg>
        </button>
        <button className="text-black">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>
        </button>
        <button className="text-gray-400">
          <div className="w-6 h-6 rounded-full bg-gray-200 border border-gray-300" />
        </button>
      </div>
    </div>
  );
};

export default ShopScreen;
