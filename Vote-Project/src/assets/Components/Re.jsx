import { useEffect, useState } from "react";

const Re = () => {
  const [marks, setMarks] = useState(0);

  let messMarks = "";

  const check = () => {
    if(marks>=40 && marks>90){
    alert("A+")
}
else if(marks>=80 && marks<=90){
    alert("A")
}
else if(marks>=70 && marks<80){
    alert("B+")
}
else if(marks>=60 && marks<70){
    alert("B")
}
else if(marks>=50 && marks<60){
    alert("C+")
}
else if(marks>=40 && marks<50){
    alert("c")
}
else {
    alert("failed")
}

  };


useEffect(()=>{
    console.log("continue")
},[])

  return (

    
    <div>
        <h1 className="text-center text-4xl text-blue-600 bold">Check Result</h1>

    
    <div className="flex items-center justify-center h-screen bg-blue-300 bg-[url('/back.webp')] bg-cover" >


      <div className="bg-white p-15 rounded-2xl shadow-xl flex flex-col items-center gap-5 w-120">
      
        
        <h1 className="text-4xl font-bold"> Marks: {marks}</h1>

        <div className="flex gap-4">
          <button onClick={() => setMarks(marks - 1)} className="bg-red-500 text-white px-5 py-2 rounded-lg">Decrease number!</button>

          <button onClick={check} className="bg-amber-400 px-4 py-2 rounded-lg">Check!</button>

          <button onClick={() => setMarks(marks + 1)} className="bg-blue-500 text-white px-4 py-2 rounded-lg">Increase number!</button>
        </div>

      </div>

    </div>
    </div>
  );
};

export default Re;