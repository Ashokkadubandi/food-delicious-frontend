import data from "./data.json";

export const foodImages = [
  { imageUrl: "https://www.indianveggiedelight.com/wp-content/uploads/2021/08/air-fryer-paneer-tikka-featured.jpg" },
  { imageUrl: "https://sinfullyspicy.com/wp-content/uploads/2014/03/1200-by-1800-images-2.jpg" },
  { imageUrl: "https://www.temptingtreat.com/wp-content/uploads/2025/02/manchurian-with-product-p1-2.jpg" },
  { imageUrl: "https://sinfullyspicy.com/wp-content/uploads/2025/02/7.jpg" },
  { imageUrl: "https://www.thegardengrazer.com/wp-content/uploads/2024/10/vegan-tomato-soup-75.jpg" },
  { imageUrl: "https://www.chilitochoc.com/wp-content/uploads/2021/01/chinese-hot-and-sour-soup-sq.jpg" },
  { imageUrl: "https://i0.wp.com/infusedliving.net/wp-content/uploads/2023/03/Paneer-makhani-scaled.webp?fit=750%2C1000&ssl=1" },
  { imageUrl: "https://masalaandchai.com/wp-content/uploads/2022/03/Butter-Chicken.jpg" },
  { imageUrl: "https://i.ytimg.com/vi/Do7ZdUodDdw/hq720.jpg?sqp=-oaymwEhCK4FEIIDSFryq4qpAxMIARUAAAAAGAElAADIQj0AgKJD&rs=AOn4CLAEQctXy1aD1723HT7omylxjn4tMQ" },
  { imageUrl: "https://www.cubesnjuliennes.com/wp-content/uploads/2020/07/Chicken-Biryani-Recipe.jpg" },
  { imageUrl: "https://encrypted-tbn2.gstatic.com/images?q=tbn:ANd9GcSbCwABYgRwxIVUgAbr0k9XoRlUXm4mbR5mPeU6pASrDFdRprnoc78BLaOHv0iUco9qp6CPJefCXyEaQHlO6ik2Hgaw7KfCRVg5s405Bg" },
  { imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/67/Rogan_Josh_Kashmiri.jpg/330px-Rogan_Josh_Kashmiri.jpg" },
  { imageUrl: "https://www.indianhealthyrecipes.com/wp-content/uploads/2021/04/dal-tadka-recipe-500x500.jpg" },
  { imageUrl: "https://myfoodstory.com/wp-content/uploads/2021/08/spicy-fish-curry-with-coconut-and-tamarind-6-500x500.jpg" },
  { imageUrl: "https://www.indianveggiedelight.com/wp-content/uploads/2023/09/matar-paneer-pulao-featured.jpg" },
  { imageUrl: "https://tiffinandteaofficial.com/wp-content/uploads/2020/11/281122_3.jpg" },
  { imageUrl: "https://falasteenifoodie.com/wp-content/uploads/2024/11/DSC02391.jpg" },
  { imageUrl: "https://palatesdesire.com/wp-content/uploads/2022/09/rasgulla-recipe@palates-desire.jpg" },
  { imageUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR7ocD3Ml4AnzEmWstqL7YUqYqCSvm1vF9DQRNgrd90YhAbRfjespSJOSVS&s=10" },
  { imageUrl: "https://www.cubesnjuliennes.com/wp-content/uploads/2019/10/Gajar-Halwa.jpg" }
];

data.forEach((item, index) => {
  if (foodImages[index]) {
    item.image = foodImages[index].imageUrl;
    item.isAdd = false;
  } else {      
    item.image = "https://via.placeholder.com/150";
  }
});

export default data;