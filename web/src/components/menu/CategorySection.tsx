import type { Category, MenuItem } from "../../types/menu"
import { MenuItemCard } from "./MenuItemCard"

interface Props{
    category: Category
    onSelectItem: (item: MenuItem) => void
}

export function CategorySection({category, onSelectItem}: Props){
    return (
        <div id= {category.id}>
            <h2>{category.name}</h2>
            {category.items.map(item => (
                <MenuItemCard key={item.id} item={item} onSelectItem={onSelectItem}/>
            ))}
        </div>
    )
}