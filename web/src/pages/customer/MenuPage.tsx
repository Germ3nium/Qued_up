import { mockMenu } from "../../data/mockmenu"
import {CategorySection } from "../../components/menu/CategorySection"
import { useState } from "react"
import type { MenuItem } from "../../types/menu"
import { ItemCustomisationModal } from "../../components/menu/ItemCustomisationModal"


export function MenuPage() {
  const [selectedItem, setSelectedItem] = useState<MenuItem | null>(null)
  const [activeCategory, setActiveCategory] = useState(mockMenu.categories[0].id)
  return (
  <div>
    <div className='flex gap-2 mb-4'>
      {mockMenu.categories.map(category => (
        <button
          key={category.id}
          onClick={() =>{ setActiveCategory(category.id)
          document.getElementById(category.id)?.scrollIntoView({
            behavior: 'smooth'})
          }}
          className= {`px-4 py-2 rounded-full font-medium ${activeCategory === category.id ? 'bg-red-600 text-white' : 'bg-white text-gray-600'}`}
        >
          {category.icon} {category.name}
        </button>
      ))}
    </div>
    {mockMenu.categories.map(category => (
      <CategorySection key={category.id} category={category} onSelectItem={setSelectedItem}/>
    ))}
    {selectedItem && (
      <ItemCustomisationModal
        item={selectedItem}
        onClose={() => setSelectedItem(null)}
      />
    )}
  </div>
)
}
