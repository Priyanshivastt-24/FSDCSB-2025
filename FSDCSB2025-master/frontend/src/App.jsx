import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [data, setData] = useState([])
  async function getData(){
    // alert("hi");
    const serverData=await fetch("http://localhost:4004/data")
    const jsonData=await serverData.json();
    setData(jsonData.msg.products);
  }
  
  function cartitem(ele){
    alert(ele);
  }
    return (
    <>
    <h2>Fetching data from node server</h2>
    {
      data.map((ele)=>(
        <div style={{border:'2px solid red'}}>
          <h2>{ele.id}:{ele.title}</h2>
          <h3>{ele.description}</h3>
          <h3>{ele.price}</h3>
          <h3>{ele.rating}</h3>
          <button onClick={()=>cartitem(ele)}>Add to Cart</button>
        </div>
      ))
    }
    <button onClick={getData}>Fetch Data</button>
    </>
  )
}

export default App