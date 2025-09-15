import React from 'react'
import FoodHeader from '../components/Header'
import DishTypes from '../components/DishTypes'
import { useSelector,useDispatch } from 'react-redux'
import FoodItem from '../components/foodItem'
import FoodDetail from '../components/foodDetail'
import { setFoodDetails } from '../app-features/foodDetails'

const FoodsPage = () => {
    const {foodList,activeType,foodDetails} = useSelector((state) => state.foodDetails);
    const activeList = foodList.filter(item => item.type === activeType);
    const dispatch = useDispatch();

    console.log(foodDetails);

    const changeFoodDetails = (itemData) => {
        dispatch(setFoodDetails(itemData));
    }

    return (
        <div className='max-h-screen flex flex-col relative pt-64 sm:pt-32'>
        <FoodHeader />
        <DishTypes />
        <div className={`bg-gray-100 flex flex-wrap justify-center items-center ${Object.keys(foodDetails).length > 0 ? 'hidden' : ''}`}>
            {activeList.length > 0 ? activeList.map((item,idx) => {
                return <FoodItem changeDetails={changeFoodDetails} key={idx} foodItem={item} />;
            }) : <p>No dishes available</p>}
        </div>
        {Object.keys(foodDetails).length > 0 && <FoodDetail />}
        </div>
    )
}

export default FoodsPage
