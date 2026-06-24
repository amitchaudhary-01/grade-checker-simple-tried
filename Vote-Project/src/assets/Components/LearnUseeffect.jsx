import React, { useEffect, useState } from 'react'
const LearnUseeffect = () => {

    const[number,setNumber]=useState()

// useEffect(()=>{
//     console.log("Hot Weather")
// },[number])

// useEffect(()=>{
//     console.log("Hot Weather")
// },[])

  return (
    <div>

        <h1 className="text-center text-blue-600">Check your age either eligible for vote or not.</h1>
        <button onClick={useEffect} className="bg-blue-500 text-white px-4 py-2 rounded-lg ">Click Me!!</button>

    </div>
  )
}

export default LearnUseeffect
