 import React from 'react'
import { useState } from 'react';
 
 const Sample = () => {

    let [state,setState]=useState({name:"",email:"",pass:""})

    function handleInput(e){
        setState({...state,[e.target.name]:e.target.vale})
    }

    function handleSubmit(e){
        e.preventDefault();
        console.log(state);
        
    }
   return (
     <div>
      <form onSubmit={handleSubmit}>
       <input type="name" name='name' placeholder='Enter a Name' onInput={handleInput}/> <br />
       <input type="email" name='email' placeholder='Enter a Email' onInput={handleInput}/> <br />
       <input type="password" name='pass' placeholder='Enter a password' onInput={handleInput}/> <br />
       <button >Submit</button>
       </form>
     </div>
   )
 }
 
 export default Sample
 