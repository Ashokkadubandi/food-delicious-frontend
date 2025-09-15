import { CiSearch } from "react-icons/ci";

const SearchBar = () => {
    return (
        <div className="flex justify-center items-center my-4 w-full md:max-w-xl lg:max-w-2xl">
            <input
            type="text"
            placeholder="Search..."
            className="px-4 py-3 border 
            border-yellow-300 rounded-lg w-full 
            focus:outline-none focus:ring-2 focus:ring-yellow-400"
            />
            <CiSearch className="ml-2 text-yellow-100 w-10 h-10"/>
        </div>
    )
}
export default SearchBar