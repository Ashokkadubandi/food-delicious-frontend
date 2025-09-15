import { useLocation } from "react-router-dom";

const DetailView = () => {
    const navigate = useLocation();
    const foodData = navigate.state;

    return(
        <div className="flex flex-col h-screen p-4 sm:p-10 sm:flex-row gap-10">
            <img className="w-full h-1/3 sm:w-1/3 sm:h-3/5 rounded-md" src={foodData.image} alt={foodData.name}/>
            <div className="flex flex-col">
                <h2 className="text-3xl font-bold mb-4">{foodData.name}</h2>
                <p className="text-gray-700 text-xl mb-4">{foodData.description}</p>
                <h3 className="text-2xl font-semibold mb-2">Ingredients:</h3>
                <ul className="pl-4 leading-extra-loose list-disc">
                    {foodData.ingredients.map((ingredient, idx) => (
                        <li key={idx} className="text-gray-600">
                            <h2 className="text-xl font-bold">{ingredient.name}:
                                <span className="text-lg font-semibold">  {ingredient.description}</span>
                            </h2>
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    )

}

export default DetailView;