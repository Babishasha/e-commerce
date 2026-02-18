import React, { useState } from 'react'
import "./Mainpage.css"

const Mainpage = (props) => {
  
  let [product,setProduct]=useState(props.data)
  function handleInput(eve){
    let filteredData=props.data.filter((ele,i)=>{
      if(ele.title.toLowerCase().includes(eve.target.value.toLowerCase())){
        return ele
      }
    })
    setProduct(filteredData)
  }
  // console.log(props.data);
  
  return (
    <div>
      <div className='search'>
        <input type="text" placeholder='Enter the product name' onInput={handleInput} />
      </div>

      <section className='main'>
        {product.map((e,i)=>{
          return <div key={e.id}>
            <h1>Title: {e.title}</h1>
            <h2>Price: Rs.{e.price}</h2>
            <h3>Rating : {e.rating.rate}</h3>
            {/* <h5>Description: {e.description}</h5> */}
            <h3>Category: {e.category}</h3>
            <img src={e.image}  alt="" />
            <button>Add to card</button>
          </div>
        })}
      </section>
    </div>
  )
}

export default Mainpage
