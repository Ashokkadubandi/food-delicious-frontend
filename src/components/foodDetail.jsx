import { useSelector,useDispatch } from "react-redux";
import { closeFoodDetails } from "../app-features/foodDetails";
import { Link } from "react-router-dom";

const FoodDetail = () => {
    const {foodDetails} = useSelector((state) => state.foodDetails);
    const dispatch = useDispatch();

    return( 
    <div className="p-4 flex flex-col fixed bottom-0 top-35 
    sm:top-30 sm:bottom-20 sm:w-[600px] sm:left-1/3 w-full 
    bg-white border-t border-gray-300 rounded-l-md shadow-lg overflow-y-auto">
        <div className="flex gap-4 mb-4 items-center">
            <img src={foodDetails.image} alt={foodDetails.name} 
        className="w-32 h-32 sm:min-w-[200px] sm:min-h-[200px] object-cover rounded-md float-left mr-4"/>
        <div className="rounded-md float-left mr-4">
            <h2 className="text-2xl font-bold">{foodDetails.name}</h2>
            <p className="text-gray-600">{foodDetails.description}</p>
            <button className="mt-2 px-4 py-2 bg-orange-500 text-white rounded-md">Add +</button>
        </div>
        </div>
        <Link to={`/ingredients/${foodDetails.id}`} state={foodDetails} className="no-underline">
            <h2 className="text-xl font-semibold mb-2 text-orange-500">Ingredients {">>>"}</h2>
        </Link>
        <button
        onClick={() => dispatch(closeFoodDetails())}
        className="mt-2 px-4 py-2 bg-red-500 text-white rounded-md">Close</button>
    </div>
    )
}

export default FoodDetail