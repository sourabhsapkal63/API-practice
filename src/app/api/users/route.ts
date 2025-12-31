// import { NextResponse } from "next/server";

// export async function GET() {
//   const users = [
//     { id: 1, name: "Sourabh" },
//     { id: 2, name: "Rahul" },
//   ];

//   return NextResponse.json(users);
// }


import { NextResponse } from "next/server";


export async function POST(request: Request) {
  const body = await request.json();

  return NextResponse.json({
    message: "User created",
    user: body,
  });
}
