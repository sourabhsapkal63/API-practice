"use client";
import { get } from "http";
import Image from "next/image";
import { use, useEffect, useState } from "react";

interface Product {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  image: string;  
}

export default function Home() { 

  const [products, setProducts] = useState<Product[]>([]);
 useEffect(() => {

  getProducts();
  }, []);
  

  const getProducts = async () => {
      const res = await fetch("https://fakestoreapi.com/products");
      const data = await res.json();
      setProducts(data);
    }
  return (

    <div>
      <h1 className="text-3xl font-bold underline">Product List</h1>

      <table>

        <thead>
          <tr>
            <th className="p-2 border">ID</th>
            <th className="p-2 border">Title</th>
            <th className="p-2 border">Price</th>
            <th className="p-2 border">Category</th>
            <th className="p-2 border">Description</th>
            <th className="p-2 border">Image</th>
          </tr>
        </thead>
        <tbody>
          {products.map((product) => (
            <tr key={product.id}>
              <td className="p-2 border">{product.id}</td>
              <td className="p-2 border">{product.title}</td>
              <td className="p-2 border">${product.price}</td>
              <td className="p-2 border">{product.category}</td>
              <td className="p-2 border">{product.description}</td>
              <td className="p-2 border">
                <Image src={product.image} alt={product.title} width={50} height={50} />
              </td>
            </tr>
          ))}
        </tbody>  
        
        
      </table>
    </div>
    
  );
}









// type User = {
//   id: number;
//   name: string;
// };

// async function getUsers(): Promise<User[]> {
//   const res = await fetch("http://localhost:3000/api/users");
//   return res.json();
// }

// export default async function Home() {
//   const users = await getUsers();

//   return(
//     <div>
//       <h2>Users</h2>
//       {users.map((u) => (
//         <p key={u.id}>{u.name}</p>
//       ))}
//     </div>
//   )
// }
// 'use client'
// import { useEffect, useState } from "react";

// interface User {
//   id: number;
//   name: string;
//   email: string;
// }

// export default function Home() {
//   const [users, setUsers] = useState<User[]>([]);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     fetch("https://jsonplaceholder.typicode.com/users")
//       .then((res) => res.json())
//       .then((data: User[]) => {
//         setUsers(data);
//         setLoading(false);
//       })
//       .catch((error) => {
//         console.error(error);
//         setLoading(false);
//       });
//   }, []);

//   if (loading) return <h2>Loading...</h2>;

//   return (
//     // <main>
//     //   <h1>User List</h1>
//     //   {users.map((user) => (
//     //     <div key={user.id}>
//     //       <p><b>{user.name}</b></p>
//     //       <p>{user.email}</p>
//     //       <hr />
//     //     </div>
//     //   ))}
//     // </main>

//     <div>
//       <h1 className="text-3xl font-bold underline">User List</h1>
       
//        <table>
//         <thead>
//           <tr>
//             <th className="p-2 border">ID</th>
//             <th className="p-2 border">Name</th>
//             <th className="p-2 border">Email</th>
//           </tr>
//         </thead>
//         <tbody>
//           {users.map((user) => (
//             <tr key={user.id}>
//               <td className="p-2 border">{user.id}</td>
//               <td className="p-2 border">{user.name}</td>
//               <td className="p-2 border">{user.email}</td>
//             </tr>
//           ))}
//         </tbody>  
//        </table>
//     </div>

    // <div className="container">
    //   <h1>User List</h1>
      
      // <div className="card-grid">
      //   {users.map((user) => (
      //     <div key={user.id} className="card">
      //       <h2>{user.name}</h2>
      //       <p>{user.email}</p>
      //     </div>
      //   ))}
      // </div>
    // </div>
//   );
// }
