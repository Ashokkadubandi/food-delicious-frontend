import { use } from "react";
import { useSelector } from "react-redux";


const DishTypes = () => {

    const {activeType, dishesCount} = useSelector((state) => state.foodDetails);

    return (
        <div className="flex justify-between items-center my-4 px-2">
            <h2 className="text-2xl">{activeType} Selected ({dishesCount})</h2>
        </div>
    )
}
export default DishTypes;