
import { NextRequest, NextResponse } from "next/server";

export async function GET(req:NextRequest,{
  params, searchParams
}:{
  params: Promise<{id:number | string}>,
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>
}){

  const {id} = await params;
  console.log(`=> ProId: `, id);
  const { category = "" } = await searchParams;

  if(!category) {
    const res = await fetch(`${process.env.DUMMY_BASE_URL}/products/${id}`);
    const product = await res.json();
    console.log("=> Products:", product);

    return NextResponse.json(product);
  } else {
    const res = await fetch(`${process.env.DUMMY_BASE_URL}/products/category/${category}`);
    const product = await res.json();
    console.log("=> Product category: ", product);

    return NextResponse.json(product);
  }
}