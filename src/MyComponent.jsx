import React , {useState,useEffect,useRef} from 'react';

function MyComponent() {
const inputRef = useRef(null);
    useEffect(()=>{
       //document.title = `number: ${ref.current}`;
        console.log('Component rendered');
        console.log(inputRef);
    },[]);
    function handleClick() {
       inputRef.current.focus();
       inputRef.current.style.backgroundColor = 'red';
    }

    return (
        <div>
            <div>
                <button onClick={handleClick}>click me</button>
                <input ref={inputRef}  />
            </div>
        </div>
    );
}

export default MyComponent;