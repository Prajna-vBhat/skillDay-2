//export default function page(){
  //let name = "Prajna"//js code declaring a variable
  //return (
    //<div>{`hello ${name}`}</div>//when u write a js or css code inside html 
  //)
//}


// export default function page(){
//   let name = "Prajna"//js code declaring a variable
//   return (
//     <div style={{backgroundColor:"yellow",color:"red"}}>{`hello ${name}`}</div>//when u write a js or css code inside html 
//   )
// }


// import Image from "next/image"
// import img from './next.png'
// import Link from "next/link"
// export default function page(){
//   let name = "Prajna"//js code declaring a variable
//   return (
//       <div>{`hello ${name}`}
//         <Image src={img} alt="Next logo" />
//         <Link href='/about'>about link</Link>
        
//       </div>

//   )
// }


// import Image from "next/image"
// import img from './next.png'
// import Link from "next/link"

// export function UserData({name,role}){
// return(
// <>
// {/* name
// age
// role */}

// {/* {name} */}

// <h3>{name}</h3>
// <h2>{role}</h2>
// </>
// )
// }
// export default function page(){
  
//   return (
//       <div>
//         {/* <UserData name="Prajna"/> */}

//         <UserData name="Prajna" role="developer"/>
//         <UserData name="Veena" role="tester"/>
//       </div>

//   )
// }


// import Image from "next/image"
// import img from './next.png'
//  import Link from "next/link"

//  export function UserData({name,role}){
//  return(
//  <div style= {{backgroundColor:"lightblue",border:"1px solid black",margin:"10px",padding:"10px"}}>
//         <Image src={img} alt="Next logo" />
//         <Link href='/about'>about link</Link>

//  <h3>{name}</h3>
//  <h2>{role}</h2>
//  </div>
//  )
//  }
//  export default function page(){
  
//    return (
//        <div style={{backgroundColor:"black",color:"black",alignItems:"center"}}>
//          {/* <UserData name="Prajna"/> */}

//          <UserData name="Prajna" role="developer"/>
//          <UserData name="Veena" role="tester"/>
//          <UserData name="Bhat" role="software eng"/>
//        </div>

//    )
//  }



//activity 
//Q1
// export function Header(){
 
//   return (
//     <div>Welcome to Code
// </div> 
//   )
// }

//Q2
// 

//Q3
// export function Header({name,age}){
//  return(
//  <div>Hello {name}, you are {age} years old.
//  </div>
//  )
// }
// export default function Greeting(){
//   return(
//   <Header name ="John" age={25}/>
//   )
// }

//Q4
// export function Header({price,currency}){
//  return(
//  <div>{currency}  {price} 
//  </div>
//  )
// }
// export default function PriceTag(){
//   return(
//   <Header price={100} currency ="USD" />
//   )
// }

// export function BookCard({ title, author }) {
//   return (
//     <div style={{
//       backgroundColor: "#ffffff",
//       borderRadius: "10px",
//       padding: "15px",
//       margin: "10px",
//       width: "260px",
//       boxShadow: "0 4px 10px rgba(0,0,0,0.2)",
//       textAlign: "center"
//     }}>
//       <p style={{ color: "#2c3e50", fontWeight: "bold" }}>
//         Title: {title}
//       </p>
//       <p style={{ color: "#555" }}>
//         Author: {author}
//       </p>
//     </div>
//   )
// }

// import react from "react"
// export default function Page() {

//   const books = [
//     { title: "The Great Gatsby", author: "F. Scott Fitzgerald" },
//     { title: "1984", author: "George Orwell" },
//     { title: "To Kill a Mockingbird", author: "Harper Lee" }
//   ];

//   return (
//     <div style={{
//       backgroundColor: "#e6f0ff",
//       minHeight: "100vh",
//       display: "flex",
//       flexDirection: "column",
//       alignItems: "center",
//       justifyContent: "center"
//     }}>

//       <h1 style={{ color: "#1a237e" }}>Book List</h1>

//       <div style={{
//         display: "flex",
//         gap: "15px",
//         flexWrap: "wrap",
//         justifyContent: "center"
//       }}>
//         {books.map((book, index) => (
//           <BookCard
//             key={index}
//             title={book.title}
//             author={book.author}
//           />
//         ))}
//       </div>

//     </div>
//   )
// }

//-------------------Day 3------------------------------------------------------------------------------
//use state
// 'use client';
// import { useState } from 'react';

// export default function page() {
//   const [txt , setTxt] = useState('')//main syntax

//   return(
//     <div>page</div>
//   )
// }


//Q4
// 'use client';
// import { useState } from 'react';

// export default function page() {
//   const [color , setColor] = useState('red')//main syntax
//   const changeColor =()=>{
//     setColor('blue')
//   }
//   return(
//     <div style={{ backgroundColor: color, padding:"20px"}}>
//       <button onClick={changeColor}>{`${color}`}</button>
//     </div>
//   )
// }


//-----------------------Activity--------------------------------------------------------------------------
//Q2
// 'use client';
// import { useState } from 'react';

// export default function page() {
//   const [count , setCount] = useState(0);//main syntax
  

//   return(
//     <div style={{ backgroundColor: "red", padding:"20px"}}>
//       {/* <button onClick={changeColor}>{`${color}`}</button> */}
//       <button onClick={()=> setCount(count + 1)}>Increase:{count}
//       </button>
//     </div>
//   )
// }

//Q1
// 'use client';
// import { useState } from 'react';

//  export default function page() {
//    const [txt , setTxt] = useState('')//main syntax

//    return(
//      <div>
//       <input type='text'
//       placeholder='Enter your name'
//       value={txt}
//       onChange={(e) => setTxt(e.target.value)}
//       />
//       <h2>Hello, {txt}</h2>
//      </div>
//    )
//  }


// Q5
//  'use client';
//  import { useState } from 'react';

//  export default function page() {
//    const [count , setCount] = useState(0);//main syntax
  

//    return(
//      <div style={{ backgroundColor: "red", padding:"20px"}}>
//        {/* <button onClick={changeColor}>{`${color}`}</button> */}
//        <button onClick={()=> setCount(count + 1)}>❤️:{count}
//        </button>
//      </div>
//    )
//  }


//Q7
// 'use client';
//   import { useState } from 'react';

//   export default function page() {
// const [age,setAge] = useState("");
//   const checkAge = () => {
//     if (age>=18){
//       setAge("Adult");
//     } else {
//       setAge("Minor");
//     }
//   };
  
//   return(
//     <div>
//       <input
//         type="number"
//         placeholder="Enter your age"
//         value={age}
//         onChange={(e) => setAge(e.target.value)}
//       />
//       <button onClick={checkAge}>
//         Check Age
//       </button>
//       <h3>{age}</h3>
//     </div>
// )
// }

//Q9
// 'use client';
//   import { useState } from 'react';

//   export default function page() {
// const [switchState,setSwitchState] = useState("ON");
//   const changeSwitch = () => {
//     if (switchState === "ON") {
//       setSwitchState("OFF");
//     } else {
//       setSwitchState("ON");
//     }
//   };

//   return(
//     <div>
//       <button onClick={changeSwitch}>
//         Change Switch State
//       </button>
//       <h3>Switch is {switchState}</h3>
//     </div>
//   )
// }


//Q
// 'use client';
//   import { useState } from 'react';

//   export default function page() {
// const [count1, setCount1] = useState(0);

//   const increment = () => setCount1(count1 + 1);
//   const decrement = () => {
//     if (count1 > 0) setCount1(count1 - 1);
//   };
//   const reset = () => setCount1(0);
  

//   return(
//     <div>
//      <h2>Count: {count1}</h2>
//       <p><button onClick={increment}>+</button></p>
//       <p><button onClick={decrement}>-</button></p>
//       <p><button onClick={reset}>Reset</button></p>
//     </div>
//   )
// }


//-----------------------------TAILWIND CSS-----------------------------------------------------------------

// 'use client'
// export default function Page() {
//   return (
//     <div>

//       <p class="text-left">So I started to walk into the water...</p>
//       <button class="bg-blue-500 ...">Button A</button>
//        <h1 className="text-xl font-bold">🛍️ Amazon</h1>

      
//     </div>
//   );
// }



// 'use client';

// import { useState } from "react";

// // Product Component
// function Product({ item, addToCart }) {
//   return (
//     <div className="bg-white/80 backdrop-blur-lg rounded-2xl p-4 shadow-md hover:shadow-2xl hover:scale-105 transition duration-300 flex flex-col">
     
//       <img
//         src={item.image}
//         alt={item.name}
//         className="h-44 mx-auto object-contain"
//       />

//       <h2 className="font-semibold text-lg mt-3">{item.name}</h2>
//       <p className="text-green-600 font-bold text-xl">₹{item.price}</p>

//       <button
//         onClick={() => addToCart(item)}
//         className="mt-auto bg-yellow-400 hover:bg-yellow-500 text-black font-semibold py-2 rounded-lg transition"
//       >
//         Add to Cart
//       </button>
//     </div>
//   );
// }

// export default function page() {
//   const [cart, setCart] = useState([]);

//   const products = [
//     {
//       id: 1,
//       name: "iPhone 14",
//       price: 80000,
//       image: "https://m.media-amazon.com/images/I/61bK6PMOC3L._SL1500_.jpg",
//     },
//     {
//       id: 2,
//       name: "Laptop",
//       price: 50000,
//       image: "https://m.media-amazon.com/images/I/71jG+e7roXL._SL1500_.jpg",
//     },
//     {
//       id: 3,
//       name: "Headphones",
//       price: 2000,
//       image: "https://m.media-amazon.com/images/I/61CGHv6kmWL._SL1500_.jpg",
//     },
//   ];

//   const addToCart = (item) => {
//     setCart([...cart, item]);
//   };

//   const total = cart.reduce((sum, item) => sum + item.price, 0);

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-gray-100 via-gray-200 to-gray-300">

//       {/* Navbar */}
//       <div className="flex justify-between items-center px-6 py-4 bg-black text-white shadow-lg">
//         <h1 className="text-xl font-bold">🛍️ Amazon</h1>

//         <input
//           type="text"
//           placeholder="Search products..."
//           className="px-4 py-2 rounded-lg text-black w-1/3"
//         />

//         <div className="relative">
//           🛒
//           <span className="absolute -top-2 -right-3 bg-red-500 text-xs px-2 py-0.5 rounded-full">
//             {cart.length}
//           </span>
//         </div>
//       </div>

//       {/* Products */}
//       <div className="p-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
//         {products.map((item) => (
//           <Product key={item.id} item={item} addToCart={addToCart} />
//         ))}
//       </div>

//       {/* Cart Section */}
//       <div className="max-w-3xl mx-auto bg-white/90 backdrop-blur-lg p-6 rounded-2xl shadow-xl mb-10">
       
//         <h2 className="text-2xl font-bold mb-4">🧾 Your Cart</h2>

//         {cart.length === 0 ? (
//           <p className="text-gray-500">Cart is empty</p>
//         ) : (
//           <>
//             {cart.map((item, index) => (
//               <div
//                 key={index}
//                 className="flex justify-between border-b py-3"
//               >
//                 <span>{item.name}</span>
//                 <span className="text-green-600 font-semibold">
//                   ₹{item.price}
//                 </span>
//               </div>
//             ))}

//             <div className="flex justify-between mt-4 text-lg font-bold">
//               <span>Total:</span>
//               <span className="text-green-700">₹{total}</span>
//             </div>

//             <button className="mt-5 w-full bg-green-600 hover:bg-green-700 text-white py-3 rounded-lg font-semibold transition">
//               Proceed to Checkout
//             </button>
//           </>
//         )}
//       </div>
//     </div>
//   );
// }


export default function Page() {
  return (
    <div className="h-screen flex items-center justify-center bg-gray-200">
      
      <div className="w-400 h-200 bg-[url('https://images.pexels.com/photos/67517/pexels-photo-67517.jpeg')] bg-cover bg-center rounded-xl shadow-2xl">
      </div>
      <div className="shadow-md ..."></div>
      <button class="bg-cyan-500 shadow-lg shadow-cyan-500/50 ...">Subscribe</button>
    
    </div>
  );
}



// 'use client';
// import { useState } from 'react';

// export default function Page() {
// const [role, setRole] = useState("Medic");
// const [power, setPower] = useState(50);
// const [countdown, setCountdown] = useState(null);
// const [destroyed, setDestroyed] = useState(false);
// useEffect(() => {
// if (countdown === null) return;

// if (countdown === 0) {
// setDestroyed(true);
// return;
// }

// const timer = setTimeout(() => {
// setCountdown(countdown - 1);
// }, 1000);

// return () => clearTimeout(timer);
// }, [countdown]);
// return (
// <div>
// <p><button onClick={() => setRole("Medic")}>
// Medic
// </button></p>

// <p><button onClick={() => setRole("Warrior")}>
// Warrior
// </button></p>

// <p><button onClick={() => setRole("Artist")}>
// Artist
// </button></p>
// <p>Power: {power}<button onClick={() => setPower(power + 10)}>
// Charge
// </button></p>
// <p><button onClick={() => setPower(power - 10)}>
// Drain
// </button></p>

// <RobotDisplay role={role} power={power}/>
// </div>
// );
// }

// export function RobotDisplay({ role, power }) {
// let bgColor;
// let icon;
// let warning = "";
// if (role === "Medic") {
// bgColor = "green";
// icon = "💊";
// }
// else if (role === "Warrior") {
// bgColor = "crimson";
// icon = "⚔️";
// }
// else if (role === "Artist") {
// bgColor = "purple";
// icon = "🎨";
// }
// return (
// <div
// style={{
// backgroundColor: bgColor,
// padding: "20px",
// color: "white",
// borderRadius: "10px",
// width: "200px",
// textAlign: "center"
// }}
// >
// <h1>{icon}</h1>
// <h3>Role: {role}</h3>
// <p>Power: {power}</p>
// </div>
// )
// }



// 'use client';
// import { useState, useEffect } from 'react';

// export default function Page() {
//   const [role, setRole] = useState("Medic");
//   const [power, setPower] = useState(50);


//   const [countdown, setCountdown] = useState(null);
//   const [destroyed, setDestroyed] = useState(false);


//   useEffect(() => {
//     if (countdown === null) return;

//     if (countdown === 0) {
//       setDestroyed(true);
//       return;
//     }

//     const timer = setTimeout(() => {
//       setCountdown(countdown - 1);
//     }, 1000);

//     return () => clearTimeout(timer);
//   }, [countdown]);

//   return (
//     <div style={{ padding: "20px" }}>

//       <h2>Select Role</h2>

//       <button onClick={() => setRole("Medic")}>Medic</button>
//       <button onClick={() => setRole("Warrior")} style={{ marginLeft: 10 }}>
//         Warrior
//       </button>
//       <button onClick={() => setRole("Artist")} style={{ marginLeft: 10 }}>
//         Artist
//       </button>


//       <h2 style={{ marginTop: 20 }}>Power Controls</h2>

//       <p>Power: {power}</p>

//       <button onClick={() => setPower(Math.min(power + 10, 100))}>
//         Charge
//       </button>

//       <button
//         onClick={() => setPower(Math.max(power - 10, 0))}
//         style={{ marginLeft: 10 }}
//       >
//         Drain
//       </button>


//       <h2 style={{ marginTop: 20 }}>Danger Zone</h2>

//       <button
//         onClick={() => setCountdown(5)}
//         disabled={countdown !== null || destroyed}
//       >
//         Self-Destruct
//       </button>

//       {countdown !== null && countdown > 0 && (
//         <p>Self-destruct in: {countdown}</p>
//       )}


//       <div style={{ marginTop: 30 }}>
//         {destroyed ? (
//           <h1>💥</h1>
//         ) : (
//           <RobotDisplay role={role} power={power} />
//         )}
//       </div>

//     </div>
//   );
// }



// function RobotDisplay({ role, power }) {

//   let bgColor;
//   let icon;
//   let warning = "";


//   if (role === "Medic") {
//     bgColor = "green";
//     icon = "💊";
//   }
//   else if (role === "Warrior") {
//     bgColor = "crimson";
//     icon = "⚔️";
//   }
//   else if (role === "Artist") {
//     bgColor = "purple";
//     icon = "🎨";
//   }


//   if (power < 20) {
//     icon = "⚠️";
//     warning = "CRITICAL";
//   }

//   return (
//     <div
//       style={{
//         backgroundColor: bgColor,
//         padding: 20,
//         color: "white",
//         borderRadius: 10,
//         width: 220,
//         textAlign: "center"
//       }}
//     >
//       <h1>{icon}</h1>
//       <h3>Role: {role}</h3>
//       <p>Power: {power}</p>

//       {power < 20 && (
//         <p style={{ color: "yellow", fontWeight: "bold" }}>
//           CRITICAL
//         </p>
//       )}

//     </div>
//   );
// }


// 'use client';
// import { useState, useEffect } from "react";

// export default function Page() {

//   // TIMER STATE (25 min default → 1500 seconds)
//   const [time, setTime] = useState(1500);
//   const [isRunning, setIsRunning] = useState(false);

//   // MOOD STATE
//   const [moodBefore, setMoodBefore] = useState(null);
//   const [moodAfter, setMoodAfter] = useState(null);

//   // SESSION STORAGE
//   const [sessions, setSessions] = useState([]);

//   // TIMER EFFECT
//   useEffect(() => {
//     let interval;

//     if (isRunning && time > 0) {
//       interval = setInterval(() => {
//         setTime(prev => prev - 1);
//       }, 1000);
//     }

//     return () => clearInterval(interval);
//   }, [isRunning, time]);


//   // LOAD FROM LOCAL STORAGE
//   useEffect(() => {
//     const saved = localStorage.getItem("focusSessions");
//     if (saved) {
//       setSessions(JSON.parse(saved));
//     }
//   }, []);

//   // SAVE TO LOCAL STORAGE
//   useEffect(() => {
//     localStorage.setItem("focusSessions", JSON.stringify(sessions));
//   }, [sessions]);


//   // FORMAT TIME
//   function formatTime(seconds) {
//     const min = Math.floor(seconds / 60);
//     const sec = seconds % 60;
//     return `${min}:${sec.toString().padStart(2, "0")}`;
//   }


//   // SAVE SESSION
//   function saveSession() {

//     if (!moodBefore || !moodAfter) {
//       alert("Select moods before and after");
//       return;
//     }

//     const newSession = {
//       date: new Date().toLocaleString(),
//       moodBefore,
//       moodAfter,
//       duration: 25
//     };

//     setSessions([...sessions, newSession]);

//     // reset
//     setMoodBefore(null);
//     setMoodAfter(null);
//     setTime(1500);
//     setIsRunning(false);
//   }


//   const moods = ["😀","😐","😔","😴","🔥"];


//   return (
//     <div className="min-h-screen bg-gray-900 text-white flex flex-col items-center p-6">

//       <h1 className="text-3xl font-bold mb-6">
//         Focus & Mood Companion
//       </h1>


//       {/* TIMER */}
//       <div className="bg-gray-800 p-6 rounded-xl shadow-lg text-center">

//         <div className="text-5xl font-mono mb-4">
//           {formatTime(time)}
//         </div>

//         <div className="space-x-2">
//           <button
//             onClick={() => setIsRunning(true)}
//             className="bg-green-500 px-4 py-2 rounded"
//           >
//             Start
//           </button>

//           <button
//             onClick={() => setIsRunning(false)}
//             className="bg-yellow-500 px-4 py-2 rounded"
//           >
//             Pause
//           </button>

//           <button
//             onClick={() => {
//               setTime(1500);
//               setIsRunning(false);
//             }}
//             className="bg-red-500 px-4 py-2 rounded"
//           >
//             Reset
//           </button>
//         </div>

//       </div>


//       {/* MOOD BEFORE */}
//       <div className="mt-6 bg-gray-800 p-4 rounded-xl">
//         <h2 className="mb-2">Mood Before</h2>

//         <div className="space-x-2">
//           {moods.map(m => (
//             <button
//               key={m}
//               onClick={() => setMoodBefore(m)}
//               className={`text-2xl p-2 rounded ${
//                 moodBefore === m ? "bg-blue-500" : "bg-gray-700"
//               }`}
//             >
//               {m}
//             </button>
//           ))}
//         </div>
//       </div>


//       {/* MOOD AFTER */}
//       <div className="mt-4 bg-gray-800 p-4 rounded-xl">
//         <h2 className="mb-2">Mood After</h2>

//         <div className="space-x-2">
//           {moods.map(m => (
//             <button
//               key={m}
//               onClick={() => setMoodAfter(m)}
//               className={`text-2xl p-2 rounded ${
//                 moodAfter === m ? "bg-blue-500" : "bg-gray-700"
//               }`}
//             >
//               {m}
//             </button>
//           ))}
//         </div>
//       </div>


//       {/* SAVE BUTTON */}
//       <button
//         onClick={saveSession}
//         className="mt-6 bg-purple-600 px-6 py-2 rounded text-lg"
//       >
//         Save Session
//       </button>



//       {/* SUMMARY */}
//       <div className="mt-8 bg-gray-800 p-4 rounded-xl w-full max-w-md">
//         <h2 className="text-xl mb-2">
//           Total Sessions: {sessions.length}
//         </h2>
//       </div>



//       {/* HISTORY */}
//       <div className="mt-4 bg-gray-800 p-4 rounded-xl w-full max-w-md">

//         <h2 className="text-xl mb-2">Session History</h2>

//         {sessions.length === 0 && (
//           <p>No sessions yet</p>
//         )}

//         {sessions.map((s, index) => (
//           <div
//             key={index}
//             className="bg-gray-700 p-2 rounded mb-2"
//           >
//             <p>{s.date}</p>
//             <p>
//               {s.moodBefore} → {s.moodAfter}
//             </p>
//           </div>
//         ))}

//       </div>

//     </div>
//   );
// }