import { NextRequest } from "next/server";

export async function POST(request: NextRequest) {
    try {
        const registerData = await request.json();
        console.log("=> Register Data:", registerData);

        // register logic to server
        const res = await fetch(`${process.env.ISHOP_BASE_URL}/users/user-signup?emailVerified=true`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(registerData)
        });

        const responseData = await res.json();

        return responseData;
    } catch(err) {
        console.log(err);
    }

}