function FocusInput(){
      const inputRef=useRef(null);


const handleOnClick=()=>{
  inputRef.current.focus();
}

return (
<>

  <input type="text" ref={inputRef} placeholder="enter your text here" required />
  <button onClick={handleOnClick}>Focus Input</button>

</>
);
}

export default FocusInput;