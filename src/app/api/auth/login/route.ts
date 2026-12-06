import { cookies } from "next/headers";
import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  const loginRequest = await request.json();

  const response = await fetch(`${process.env.ISHOP_BASE_URL}/auth/login`, {
    method: "POST",
    headers: {
      "Content-type": "application/json",
    },
    // body : JSON.stringify(loginRequest)
    body: JSON.stringify(loginRequest),
  });
  const responseData = await response.json();
  const cookieData = await cookies()
      const cookieName = 'refresh_token'
      const cookieValue = responseData?.refreshToken;
      cookieData.set(cookieName,cookieValue)

  return NextResponse.json(responseData);
}