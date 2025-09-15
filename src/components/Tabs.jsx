import { useDispatch } from "react-redux";
import { setActiveTab } from "../app-features/foodDetails";

const Tabs = () => {
    const tabs = ["MainCourse", "Starter", "Dessert", "Sides"];
    const dispatch = useDispatch();
    return (
        <div className="flex justify-center space-x-2 md:space-x-8 my-4">
            {tabs.map((tab) => (
                <button key={tab} onClick={() => dispatch(setActiveTab(tab.toLowerCase()))}
                className="text-md sm:text-lg px-4 py-1 sm:px-5 sm:py-2 bg-orange-700 text-white
                lg:bg-transparent rounded md:hover:bg-white md:hover:text-orange-500
                transition duration-200 ease-in-out"
                >
                    {tab}
                </button> 
            ))}
        </div>
    )
}
export default Tabs
