import { useState } from 'react'

function App() {
  const [count, setCount] = useState(0)

function add(e){
   e.preventDefault();
  setCount(count + 1)
}
function sub(e){
   e.preventDefault();
   setCount(count - 1)
}

console.log("check",count);











  return (
   <>
<h1>Number is: {count}</h1>
   <button onClick={add}>Add</button>
   <button onClick={sub}>Remove</button>
   <p>this is {count}</p>
   <h1>Number is: {count}</h1><h1>Number is: {count}</h1><h1>Number is: {count}</h1><h1>Number is: {count}</h1>

   </>
  )
}

export default App
