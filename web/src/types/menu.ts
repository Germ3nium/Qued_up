export interface Modifier{
    id: string
    name:string;
    modifierPrice:number;
}

export interface ModifierGroup{
    id: string;
    name: string;
    min: number;
    max:number;
    options: Modifier[];
}

export interface MenuItem{
    id: string;
    name: string;
    price: number;
    description: string;
    modifierGroups: ModifierGroup[];
}
export interface Category{
    id: string;
    name: string;
    icon?: string;
    items: MenuItem[];
}

export interface Menu{
    id: string
    name: string
    categories: Category[]
}





