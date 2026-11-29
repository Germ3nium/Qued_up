import type { MenuItem } from "../../types/menu";

interface Props{
    item:MenuItem
    onClose: () => void
}

export function ItemCustomisationModal ({item,onClose}: Props){

    return (
  <div className="fixed inset-0 bg-black/50 flex items-center justify-center">
    <div className="bg-white rounded-lg p-6 w-full max-w-md">
      <h1 className = "font-bold text-xl mb-4">{item.name}</h1>
      {item.modifierGroups.map(group => (
        <div key={group.id}>
          <h3 className = "font-semibold mt-4 mb-2">{group.name}</h3>
          {group.options.map(option => (
            <div className = "flex justify-between py-1" key={option.id}>
              {option.name}
              <span>R{option.modifierPrice.toFixed(2)}</span>
            </div>
          ))}
        </div>
      ))}
      <button className = "mt-4 W-full bg-red-600 text-white py-2 rounded-lg w-full" onClick={onClose}>Close</button>
    </div>
  </div>
)

}