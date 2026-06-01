import React from 'react';
import { appIcons } from '../ImageList';

export interface CategoryItem {
  id: string;
  name: string;
  image: string;
}

interface CategoryCarouselProps {
  categories: CategoryItem[];
  selectedId?: string;
  onCategoryClick?: (category: CategoryItem) => void;
  onAddNew?: () => void;
}

const CategoryCard: React.FC<{
  category: CategoryItem;
  isSelected: boolean;
  onClick?: () => void;
}> = ({ category, isSelected, onClick }) => {
  return (
    <div
      className="flex flex-col items-center flex-shrink-0 cursor-pointer snap-start outline-none group"
      onClick={onClick}
      role="button"
      tabIndex={0}
      aria-label={`Category ${category.name}`}
      onKeyDown={(e) => e.key === 'Enter' && onClick?.()}
    >
      <div
        className={`w-[72px] h-[72px] rounded-full p-[3px] border-[3px] transition-all duration-300 group-focus-visible:ring-2 group-focus-visible:ring-offset-2 group-focus-visible:ring-[#aa3bff] ${
          isSelected ? 'border-[#aa3bff]' : 'border-[#D1D5DB]'
        }`}
      >
        <img
          src={category.image}
          alt={category.name}
          className="w-full h-full rounded-full object-cover"
        />
      </div>
      <span
        className={`mt-2 text-[14px] transition-all duration-300 ${
          isSelected ? 'font-semibold text-black dark:text-white' : 'text-gray-600'
        }`}
      >
        {category.name}
      </span>
    </div>
  );
};

const AddCategoryCard: React.FC<{ onAddNew?: () => void }> = ({ onAddNew }) => {
  return (
    <div
      className="flex flex-col items-center flex-shrink-0 cursor-pointer snap-start outline-none group"
      onClick={onAddNew}
      role="button"
      tabIndex={0}
      aria-label="Add New Category"
      onKeyDown={(e) => e.key === 'Enter' && onAddNew?.()}
    >
      <div className="w-[72px] h-[72px] rounded-full border-[3px] border-[#D1D5DB] flex items-center justify-center bg-gray-50 transition-all duration-300 group-focus-visible:ring-2 group-focus-visible:ring-offset-2 group-focus-visible:ring-[#aa3bff]">
        <img src={appIcons.plusCircle} alt="Add" className="w-8 h-8 opacity-50" />
      </div>
      <span className="mt-2 text-[14px] text-gray-600">New</span>
    </div>
  );
};

export const CategoryCarousel: React.FC<CategoryCarouselProps> = ({
  categories,
  selectedId,
  onCategoryClick,
  onAddNew,
}) => {
  return (
    <div className="w-full bg-white dark:bg-transparent py-4 px-4 overflow-hidden">
      <div className="flex overflow-x-auto no-scrollbar snap-x snap-mandatory gap-[20px] px-[16px]">
        {onAddNew && <AddCategoryCard onAddNew={onAddNew} />}
        {categories.map((category) => (
          <CategoryCard
            key={category.id}
            category={category}
            isSelected={category.id === selectedId}
            onClick={() => onCategoryClick?.(category)}
          />
        ))}
      </div>
    </div>
  );
};

export default CategoryCarousel;
