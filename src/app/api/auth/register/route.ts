import { cookies } from "next/headers";
import { NextRequest, NextResponse } from "next/server";

export async function POST(request:NextRequest) {

  
    const registerRequest = await request.json();
  
    const response = await fetch(`${process.env.ISHOP_BASE_URL}/users/user-signup?emailVerified=true`,
       {
      method : 'POST',
      headers : {
      'Content-type' : "application/json"
       },
      body : JSON.stringify(registerRequest) 
    }
    )

    const responseData = await response.json();
  
  
    return NextResponse.json(responseData);
}