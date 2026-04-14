import  { useState } from "react";

export function SearchExample(){
    const [ query, setQuery ] = useState('');
    return(<>
        <input type="text" value={query}/>
    </>)
}