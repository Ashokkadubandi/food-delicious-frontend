import SearchBar from "./SearchBar"
import Tabs from "./Tabs"

const FoodHeader = () => {
    return (
        <header className="bg-orange-200 fixed z-50 top-0 left-0 right-0 md:bg-orange-400 flex flex-wrap sm:gap-4 xl:justify-between items-center p-2 sm:p-4">
            <img src="https://img.freepik.com/premium-vector/food-logo-with-yellow-background_448156-382.jpg"
            alt="Food Logo" className="h-12 w-12 rounded-full"/>
            <SearchBar />
            <Tabs />
        </header> 
    )
}
export default FoodHeader