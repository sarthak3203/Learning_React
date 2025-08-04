import FoodItems from "./components/FoodItems";
import ErrorMsg from "./components/ErrorMsg";
import Container from "./components/Container";
import Input from "./components/Input";
import { useState } from "react";
function App() {
  //let food = [];
  //let food = ["Dal", "Sabji", "Fruit", "Veg", "Roti", "Rice"];
  let [foodItems, setFoodItem] = useState(["Dal", "Sabji", "Fruit", "Veg", "Roti", "Rice"])
  //passes initial value of food and setFood method can update or add the food in the list.

  //let textToShow = "Items entered by user"; old version

  // let [textToShow, setTextToShow] = useState("Items entered by the user");
  //useState array has 2 elements, first is initial state value passed in useState, second is the method to change the initial value.

  const onKeyDown = (event) => {
    if (event.key === "Enter") {
      let newFoodItem = event.target.value;
      event.target.value = ""; //empties input box once newFoodItem is added in the list i.e., when enter is pressed
      let newItems = [...foodItems, newFoodItem]; //newFoodItem is added to existing foodItems arr and a new array newItems is created
      setFoodItem(newItems); //passes neItems to useState which updates foodItems array to newItems and a new Item is added in the list, but IT WILL BE GONE AS SOON AS THE PAGE IS REFRESHED.

    }
  };
  /*here event contains every information of the event and inside event, target.value contains whatever is typed in the input box, so event.target.value gives whatever we type in the input box*/

  return (
    <>
      <Container>
        <h1>Healthy Foods</h1>
        <Input handleOnKeyDown={onKeyDown}></Input>
        {/*it passes handleOnchange function to the child component Input, which will use it*/}
        {/*<p>{textToShow}</p>*/}
        {/*vese to isko dikhani chiye value entered by user, lekin ye dikhayega ni cos it only get painted once when we call App component and at that time it takes the value given to it, so now we know that these components are stateless and to solve this problem, we will use 26. MANAGING STATES. i.e., useState hook*/}
        <ErrorMsg item={foodItems}></ErrorMsg>
        <FoodItems item={foodItems}></FoodItems>

      </Container>
    </>
  );

}
export default App;