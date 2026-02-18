import React, { useState,useEffect } from 'react'
import Mainpage from './Mainpage'
import Spinner from './Spinner'
import "./index.css"

const App = () => {
    let [data,setData]=useState(null)

     useEffect(()=>{
        async function abc(){
            let res=await fetch('https://fakestoreapi.com/products')
            let dataFromServer=await res.json()

            setData(dataFromServer)
        }
        abc()
     },[])
  return (
    <div>
        {data? <Mainpage data={data}></Mainpage> : <Spinner></Spinner>}
    </div>
  )
}

export default App
