import type { MenuItem } from "../../types/menu"

interface Props{
    item: MenuItem
    onSelectItem: (item: MenuItem) => void
}

export function MenuItemCard({item, onSelectItem }: Props){
    return (<div onClick={()=> onSelectItem(item)}>
        <h2>{item.name}</h2>
        <p>{item.description}</p>
        <p>R{item.price.toFixed(2)}</p>

    </div>)
}