import './App.css'
import { useState } from 'react'
import CoverSection from './components/profile/CoverSection'
import ImageSection from './components/profile/ImageSection'
import DetailSection from './components/profile/DetailSection'
import DescriptionSection from './components/profile/DescriptionSection'
import CategoryCarousel, { type CategoryItem } from './components/profile/CategoryCarousel'
import ShopScreen from './components/shop/ShopScreen'
import { shopImages } from './components/ImageList'

function App() {
  const [selectedCategory, setSelectedCategory] = useState<string | undefined>('female')

  const categories: CategoryItem[] = [
    { id: 'female', name: 'Female', image: shopImages.female[0] },
    { id: 'male', name: 'Male', image: shopImages.male[0] },
    { id: 'gowns', name: 'Gowns', image: shopImages.gowns[0] },
    { id: 'shirts', name: 'Shirts', image: shopImages.shirts[0] },
    { id: 'pants', name: 'Pants', image: shopImages.pants[0] },
    { id: 'bags', name: 'Bags', image: shopImages.bags[0] },
  ]

  const handleSelect = (category: CategoryItem) => {
    setSelectedCategory(category.id)
  }

  const handleAddNew = () => {
    console.log('Add new category clicked')
  }

  return (
    <div className="flex flex-col min-h-screen">
      <CoverSection />
      <ImageSection />
      <DetailSection />
      <DescriptionSection />
      <CategoryCarousel
        categories={categories}
        selectedId={selectedCategory}
        onCategoryClick={handleSelect}
        onAddNew={handleAddNew}
      />
      <ShopScreen />
    </div>
  )
}

export default App
