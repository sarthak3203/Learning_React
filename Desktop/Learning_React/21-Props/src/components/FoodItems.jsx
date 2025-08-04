import Items from "./Items";
import { useState } from "react"; //import it to use useState hook.
function FoodItems({ item }) {
  let [activeItems, setActiveItems] = useState([]);
  let onBuyButton = (event, item) => {
    let newItems = [...activeItems, item];
    setActiveItems(newItems);
  };


  return (
    <>
      <ul class="list-group">
        {item.map((item) => (
          <Items key={item}
            foodItem={item}
            bought={activeItems.includes(item)}
            handleBuyButton={(event) => onBuyButton(event, item)}

          ></Items>
          /*passing every item to Items component through foodItem variable*/

        ))}

      </ul>
    </>
  );

};
export default FoodItems;
