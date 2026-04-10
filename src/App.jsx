import { useEffect, useState } from 'react'
import './App.css'
import Watch from './components/Watch/Watch'

function App() {
  const [watches, setWatches] = useState([]);

  useEffect(() => {
    fetch('watches.json')
    .then(res => res.json())
    .then(data => setWatches(data))
  }, [])
  
//   const watches = [
//   { id: 1, name: "Apple Watch Series 9", price: 399 },
//   { id: 2, name: "Galaxy Watch 6", price: 299 },
//   { id: 3, name: "Amazfit GTR 4", price: 199 },
//   { id: 4, name: "Fitbit Versa 4", price: 229 },
//   { id: 5, name: "Huawei Watch GT 3", price: 249 }
// ];
  // const watches = [
  //     {id: 1, name: 'Apple watch', price: 200},
  //     {id: 2, name: 'Samsung watch', price: 200},
  //     {id: 3, name: 'MI watch', price: 200},
  // ]

  return (
    <>
      
          <h1>Get started</h1>
          {
           watches.map(watch => <Watch key={watch.id} watch={watch}></Watch>) 
          }
    </>
  )
}

export default App
