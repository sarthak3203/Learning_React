import { useEffect } from "react";
import { useState } from "react";

let CurrentTime = () => {
  const [time,setTime]=useState(new Date());
  useEffect(()=>{
    console.log("interval started");
    const intervalId=setInterval(()=>{
      setTime(new Date());
    },1000);

    return ()=>{
      clearInterval(intervalId);
      console.log("interval cancelled");
    }
  },[])
  return <p className="lead">This is the current time:{time.toLocaleDateString()}-{" "}{time.toLocaleTimeString()} </p>
};
export default CurrentTime;