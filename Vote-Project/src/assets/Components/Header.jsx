import { useEffect, useState } from "react";

const Header = () => {
  const [age, setAge] = useState(0);

  let message = "";

  const checkAge = () => {
    if (age >= 18 && age <= 80) {
      message = "You are eligible to vote";
      alert(message);
    } else {
      message = "You are not eligible to vote";
      alert(message);
    }
  };


//   useEffect(()=>{
//     console.log("Learning useEffect")
//   },[])

// useEffect(()=>{
//     console.log("Hello")
// },[age])


useEffect(()=>{
    console.log("Hot")
},[age])

  return (
    
    <div className="flex items-center justify-center h-screen bg-blue-300 bg-[url('/back.webp')] bg-cover" >


      {/* <img src="back.webp"/>  */}

      <div className="bg-white p-15 rounded-2xl shadow-xl flex flex-col items-center gap-5 w-120">
      
        
        <h1 className="text-4xl font-bold"> Age: {age}</h1>

        <div className="flex gap-4">
          <button onClick={() => setAge(age - 1)} className="bg-red-500 text-white px-5 py-2 rounded-lg">Decrease Age!</button>

          <button onClick={checkAge} className="bg-amber-400 px-4 py-2 rounded-lg">Check!</button>

          <button onClick={() => setAge(age + 1)} className="bg-blue-500 text-white px-4 py-2 rounded-lg">Increase Age!</button>
        </div>

      </div>

    </div>
  );
};

export default Header;