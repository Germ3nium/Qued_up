import type { MenuItem } from "../../types/menu"

interface Props{
    item: MenuItem
    onSelectItem: (item: MenuItem) => void
}

export function MenuItemCard({item, onSelectItem }: Props){
    return (<div className = "bg-white rounded-lg shadow-md p-4 mb-3" onClick={()=> onSelectItem(item)}>
        <h2 className = "font-bold text-lg">{item.name}</h2>
        <p className = "text-gray-500 text-sm">{item.description}</p>
        <p className = "font-semibold mt-2">R{item.price.toFixed(2)}</p>

    </div>)
}