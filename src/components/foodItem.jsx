const FoodItem = props => {
    const {changeDetails} = props;
    const {name, description,image,isAdded} = props.foodItem;
    return ( 
        <div onClick={() => changeDetails(props.foodItem)} className="relative z-index-10 flex flex-col m-4 w-full sm:w-72 bg-white p-4 rounded-sm shadow-md">
            <button className="absolute w-1/5 sm:w-1/3 top-2 right-2 px-2 py-2 bg-red-500 text-white rounded-lg">{isAdded ? "Remove" : "Add +"}</button>
            <img className="w-full h-48 object-cover rounded-md" src={image} alt={name} />
            <h3 className="text-lg font-semibold py-2">{name}</h3>
            <p className="text-gray-600 truncate w-1/2">{description}</p>
            <span className="text-orange-500">Read more</span>
        </div>
    )
}
export default FoodItem