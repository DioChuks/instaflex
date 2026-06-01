import React from 'react';
import { type ShopPost } from './types';

interface ShopPostCardProps {
  post: ShopPost;
  onPostClick?: (post: ShopPost) => void;
  onProductClick?: (post: ShopPost) => void;
  onBrandClick?: (post: ShopPost) => void;
}

const BrandBadge: React.FC<{ brand: ShopPost['brand']; onClick?: () => void }> = ({
  brand,
  onClick,
}) => (
  <div
    onClick={(e) => {
      e.stopPropagation();
      onClick?.();
    }}
    className="absolute top-3 right-3 w-10 h-10 bg-white rounded-full shadow-md flex items-center justify-center p-1.5 cursor-pointer z-10 transition-transform active:scale-95"
  >
    <img src={brand.logo} alt={brand.name} className="w-full h-full object-contain rounded-full" />
  </div>
);

const ProductPill: React.FC<{ product: ShopPost['product']; onClick?: () => void }> = ({
  product,
  onClick,
}) => (
  <div
    onClick={(e) => {
      e.stopPropagation();
      onClick?.();
    }}
    className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-2 px-3 py-1.5 bg-white/80 backdrop-blur-md rounded-full shadow-lg border border-white/50 cursor-pointer z-10 transition-all hover:bg-white active:scale-95 max-w-[85%]"
  >
    <div className="w-8 h-8 rounded-full overflow-hidden flex-shrink-0 bg-gray-100">
      <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
    </div>
    <div className="flex flex-col overflow-hidden">
      <span className="text-[12px] font-medium text-black truncate leading-tight">
        {product.name}
      </span>
      {product.price > 0 && (
        <span className="text-[10px] text-gray-600 leading-none">
          ${product.price.toLocaleString()}
        </span>
      )}
    </div>
  </div>
);

const QuickShopButton: React.FC = () => (
  <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center pointer-events-none">
    <button className="bg-white text-black px-4 py-2 rounded-full text-sm font-semibold shadow-xl pointer-events-auto transform translate-y-4 group-hover:translate-y-0 transition-transform duration-200">
      Shop Now
    </button>
  </div>
);

const ShopPostCard: React.FC<ShopPostCardProps> = ({
  post,
  onPostClick,
  onProductClick,
  onBrandClick,
}) => {
  return (
    <div
      className="relative group rounded-2xl overflow-hidden cursor-pointer bg-gray-100 transition-transform duration-300 hover:shadow-2xl"
      onClick={() => onPostClick?.(post)}
    >
      {/* Main Lifestyle Image */}
      <img
        src={post.image}
        alt="Shopping discovery"
        className="w-full h-auto object-cover block transition-transform duration-500 group-hover:scale-105"
      />

      {/* Brand Badge */}
      <BrandBadge brand={post.brand} onClick={() => onBrandClick?.(post)} />

      {/* Product Pill */}
      <ProductPill product={post.product} onClick={() => onProductClick?.(post)} />

      {/* Hover Overlay */}
      <QuickShopButton />
    </div>
  );
};

export default ShopPostCard;
