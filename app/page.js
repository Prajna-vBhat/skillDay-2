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

export function BookCard({ title, author }) {
  return (
    <div style={{
      backgroundColor: "#ffffff",
      borderRadius: "10px",
      padding: "15px",
      margin: "10px",
      width: "260px",
      boxShadow: "0 4px 10px rgba(0,0,0,0.2)",
      textAlign: "center"
    }}>
      <p style={{ color: "#2c3e50", fontWeight: "bold" }}>
        Title: {title}
      </p>
      <p style={{ color: "#555" }}>
        Author: {author}
      </p>
    </div>
  )
}

import react from "react"
export default function Page() {

  const books = [
    { title: "The Great Gatsby", author: "F. Scott Fitzgerald" },
    { title: "1984", author: "George Orwell" },
    { title: "To Kill a Mockingbird", author: "Harper Lee" }
  ];

  return (
    <div style={{
      backgroundColor: "#e6f0ff",
      minHeight: "100vh",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center"
    }}>

      <h1 style={{ color: "#1a237e" }}>Book List</h1>

      <div style={{
        display: "flex",
        gap: "15px",
        flexWrap: "wrap",
        justifyContent: "center"
      }}>
        {books.map((book, index) => (
          <BookCard
            key={index}
            title={book.title}
            author={book.author}
          />
        ))}
      </div>

    </div>
  )
}