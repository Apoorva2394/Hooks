import React, { useState } from 'react'

const App = () => {
  const [name,setName]=useState('');
  const[email,setEmail]=useState('');
  const [allusers,setallusers]=useState([]);
  function submitHandler(e){
    e.preventDefault();
     const oldusers= [...allusers];
     oldusers.push({ name, email});
     setallusers(oldusers);
    //  alternte method in one linee
    // setallusers([...allusers,{ name, email}]); 
     setName('')
     setEmail('')
  }
  return (
   <>
    <form onSubmit={(e)=>{submitHandler(e)}}>
      <input type="text"
      placeholder='enter your name'
      value={name}
      required
      onChange={(e)=>{
        setName(e.target.value)
      }}
      />
      <input type="text" 
      placeholder='enter your email'
      value={email}
      required
      onChange={(e)=>{
        setEmail(e.target.value)
      }}/>

      <button >submit
      </button>
    </form>
    {allusers.map(function (elem,idx){
      return <div key={idx}>
        <h4>{elem.name}</h4>
        <p>{elem.email}</p>
      </div>
    })}
    </>
  )
}

export default App
