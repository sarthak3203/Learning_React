const ErrorMsg = ({ item }) => {

  return (
    <>
      {item.length === 0 && <h3>I am still hungry!</h3>}
      {/*if fooditems are zero, display I am still hungry msg*/}
    </>
  )

};
export default ErrorMsg;