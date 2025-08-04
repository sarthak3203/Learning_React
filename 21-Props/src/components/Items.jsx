import styles from "./Items.module.css"
const Items = ({ foodItem, handleBuyButton, bought }) => {

  //taking foodItem as JS variable from FoodItems.jsx
  return (
    <>
      <li className={`list-group-item ${bought && "active"}`}>
        {foodItem}



        <button className={`${styles.button} btn btn-info `}


          onClick={handleBuyButton}>Buy</button>

      </li>{/*import kg-item from styles i.e.  our items.modular.css class*/}

      {/*Maps each item from foodItems to the Item in the list,works as a loop and can run for all elements in the array whether they are 20 or 200*/}
    </>
  );
}
export default Items;