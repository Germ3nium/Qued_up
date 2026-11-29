import type { Menu } from "../types/menu"


export const mockMenu: Menu = {
    id: '1',
    name: 'Burger Boss',
    categories: [
        {
            id: 'c1',
            name: 'Burgers',
            icon: '🍔',
            items: [
                {
                    id: 'm1',
                    name: 'Classic Burger',
                    price: 9.99,
                    description: 'A delicious classic burger',
                    modifierGroups: [
                        {
                            id:'mc1', name:'Extra Toppings', min:0,max:3, options: [
                                {id:'o1', name:'Bacon', modifierPrice:2.99},
                                {id:'o2', name:'Avocado', modifierPrice:3.99},
                                {id:'o3', name:'Extra Cheese', modifierPrice:5.99},

                            ]
                        },
                        {
                            id:'mc2',name:'Size', min:1,max:1, options: [
                                {id:'o7', name:'Single', modifierPrice:0},
                                {id:'o8', name:'Double', modifierPrice:5.99},
                                { id:'o9',name:'Triple', modifierPrice:10.99},

                            ]
                        }
                    ]
                },
                {
                    id: 'm2',
                    name: 'Cheese Burger',
                    price: 10.99,
                    description: 'A delicious cheese burger',
                    modifierGroups: [
                        {
                            id:'mg1',name:'Extra Toppings', min:0, max:3, options:
                            [{id:'o4', name:'Bacon', modifierPrice:2.99},
                                { id:'o5',name:'Avocado', modifierPrice:3.99},
                                {id:'o6', name:'Extra Cheese', modifierPrice:5.99}
                                ]
                        },
                        {
                            id:'mg2',name:'Size', min:1,max:1, options: [
                                {id:'o9', name:'Single', modifierPrice:0},
                                {id:'o10', name:'Double', modifierPrice:10.99},
                                { id:'o11',name:'Triple', modifierPrice:15.99},

                            ]
                        }
    
                    ]
                       
                }
            ]
        },
        {
            id: 'c2',
            name: 'Sides',
            icon: '🍟',
            items: [
                {
                    id: 'm3',
                    name: 'Fries',
                    price: 4.99,
                    description: 'Crispy golden fries',
                    modifierGroups: []
                }
            ]
        }
]

}