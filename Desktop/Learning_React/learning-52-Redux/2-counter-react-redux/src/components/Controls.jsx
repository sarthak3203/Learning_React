import { useDispatch } from "react-redux";
import { useRef } from "react";

const Controls=()=>{

const dispatch = useDispatch();
const inputElement = useRef();

const handleIncrement=()=>{
  dispatch({type:"INCREMENT"});

}

const handleDecrement=()=>{
  dispatch({type:"DECREMENT"});
  
}

const handlePrivacyToggle=()=>{
  dispatch({type:"PRIVACY_TOGGLE"});
  
}

const handleAdd=()=>{
  dispatch({type:"ADDITION", payload:{num:inputElement.current.value,},});
  inputElement.current.value="";
  
}

const handleSub=()=>{
  dispatch({type:"SUBTRACTION", payload:{num:inputElement.current.value,},});
  inputElement.current.value="";
  
}

    return  (
      <>
        <div className="d-grid gap-2 d-sm-flex justify-content-sm-center">
        <button type="button" className="btn btn-primary" onClick={handleIncrement}>+1</button>
        <button type="button" className="btn btn-success" onClick={handleDecrement}>-1</button>
        <button type="button" className="btn btn-warning" onClick={handlePrivacyToggle}>PRIVACY TOGGLE</button>
      </div>

       <div className="d-grid gap-2 d-sm-flex justify-content-sm-center control-row">
<input type="text" className="number-input" placeholder="Enter Number" ref={inputElement}/>
<button type="button" className="btn btn-info" onClick={handleAdd} >ADD</button>
<button type="button" className="btn btn-danger" onClick={handleSub} >SUBTRACT</button>
</div>

</>

        

    );    
}

export default Controls;