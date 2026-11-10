

// support with HTTP method
// GET, POST, PUT,PATCH, DELETE, UPDATE, OPTION, HEADER

import { NextResponse } from "next/server"
// NextResponse, NextRequest 

export function GET(req:NextResponse){
  
  const cookies = req.cookies.get('sanford-secret');
  const person = {
    "name": "Sanford",
    "age": 18,
    "dob": "27-06-2008"
    }
  return NextResponse.json(cookies);
}