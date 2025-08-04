import {useSelector} from "react-redux";
import counterStore from "../store";
const DisplayCounter=()=>{

const counter=  useSelector((counterStore)=>counterStore.counter);

    return(
        <>
      <p className="lead mb-4">Counter Current Value: {counter}</p>
        </>
    );

}
export default DisplayCounter;