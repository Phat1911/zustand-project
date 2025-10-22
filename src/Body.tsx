import { useState } from 'react'
import './index.css'
import { useRecipe } from './List';

const Body = () => {
    const [name, setName] = useState <string> ('');
    const [ingredient, setIngredient] = useState <string> ('');
    const [intro, setIntro] = useState <string> ('');

    const { list, Add, Del} = useRecipe((state) => state);
    // const del = useRecipe((state) => state.Del);

    return (
        <div className="bg-white p-[30px_30px] box">
            <h1 className="font-bold text-center text-[1.5rem]">Recipe Book</h1>

            <input 
                type="text" 
                placeholder="Recipe Name"    
                className='focus:outline-green-400 rounded-lg'
                value={name}
                onChange={(e) => setName(e.target.value)}
            /> <br />

            <input 
                type="text" 
                placeholder="Ingredient (comma separated)"
                className='focus:outline-green-400 rounded-lg'
                value={ingredient}
                onChange={(e) => setIngredient(e.target.value)}
            /> <br />

            <textarea 
                placeholder="Instructions"
                className='focus:outline-green-400 rounded-lg'
                value={intro}
                onChange={(e) => setIntro(e.target.value)}
            ></textarea> <br />

            <button 
                className='rounded-lg bg-green-500 p-[10px_15px] text-white mt-[20px] cursor-pointer active:bg-black'
                onClick={() => Add({ name, ingredient, intro })}
            >Add Recipe</button>

            {list.map((recipe, id) => (
                <div className='w-[400px] flex justify-between items-center mt-[10px]' key={id}>
                    <div>
                        {recipe.name} <br />
                        <b>Ingredient:</b> {recipe.ingredient} <br />
                        <button className='bg-yellow-500 text-whtie p-[5px_10px] rounded-lg font-bold mt-[10px] text-white'>Edit</button>
                    </div>

                    <button className='bg-red-500 p-[10px_20px] active:bg-white text-white font-bold rounded-sm'
                        onClick={() => Del(id)}
                    >Delete</button>
                </div>
            ))}
        </div>
    )
}

export default Body