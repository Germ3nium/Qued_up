import type { MenuItem } from "../../types/menu";

interface Props{
    item:MenuItem
    onClose: () => void
}

export function ItemCustomisationModal ({item,onClose}: Props){

    return (<div>
        <h1>{item.name}</h1>
        {item.modifierGroups.map(group=>(
            <div key = {group.id}>
            <h3>{group.name}</h3>
            {group.options.map(option =>(
                <div key = {option.id}>
                    {option.name}
                    R{option.modifierPrice.toFixed(2)}
                </div>
            ))}
            </div>
        ))}
        <button onClick={onClose}>Close</button>
    </div>)

}