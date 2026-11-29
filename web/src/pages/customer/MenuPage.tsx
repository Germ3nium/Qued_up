import { mockMenu } from "../../data/mockmenu"
import {CategorySection } from "../../components/menu/CategorySection"
import { useState } from "react"
import type { MenuItem } from "../../types/menu"
import { ItemCustomisationModal } from "../../components/menu/ItemCustomisationModal"


export function MenuPage() {
  const [selectedItem, setSelectedItem] = useState<MenuItem | null>(null)
  return (
    <div>
      {mockMenu.categories.map(category => (
        <CategorySection key={category.id} category={category} onSelectItem={setSelectedItem}/>
      ))}
      {selectedItem && (
        <ItemCustomisationModal
        item = {selectedItem}
        onClose={() => setSelectedItem(null)}
        />
      )}
    </div>
  )
}
