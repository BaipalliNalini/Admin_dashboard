import React, { useState } from 'react';
import OneSibling from './OneSibling';

const ToggleText = () => {
        const [show,setShow]=useState("hello");
        const handleShow=()=>{
            setShow("GoodBye");
        }
  return (
    <div>
      <button type='button' onClick={handleShow}>clickMe</button>
      <OneSibling show={show}/>
    </div>
  );
}

export default ToggleText;
