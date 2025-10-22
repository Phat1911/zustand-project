import { create } from "zustand";

type recipe = {
    name: string;
    ingredient: string;
    intro: string;
};

type recipeApp = {
    list: recipe[];
    Add: (element: recipe) => void;
    Del: (id: number) => void;
};

export const useRecipe = create <recipeApp> ((set) => ({
    list: [],
    Add: (element: recipe) => set((state) => ({ list: [...state.list, element] })),
    Del: (id: number) => set((state) => ({ list: state.list.filter((_, i) => i != id) })),
}));

const List = () => {

    return (
        <div>

        </div>
    )
}

export default List