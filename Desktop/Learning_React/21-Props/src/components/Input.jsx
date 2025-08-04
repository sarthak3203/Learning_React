import styles from "./Input.module.css"

function Input({ handleOnKeyDown })
/*took handleOnKeyDown function directly from parent App.jsx and will just use it*/ {
  return (
    <>
      <input type="text" className={styles.input} placeholder="Enter food here"
        onKeyDown={handleOnKeyDown} />
    </>
    //onKeyDown tells every key which is pressed on the keyboard

  );
}

export default Input;