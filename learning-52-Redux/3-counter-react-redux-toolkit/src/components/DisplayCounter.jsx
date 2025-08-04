import {useSelector} from "react-redux";
import counterStore from "../store";
const DisplayCounter=()=>{

const {counterVal}=  useSelector((counterStore)=>counterStore.counter);

    return(
        <>
      <p className="lead mb-4">Counter Current Value: {counterVal}</p>
        </>
    );

}
export default DisplayCounter;