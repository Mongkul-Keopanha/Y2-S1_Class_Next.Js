
'use client'

import { ProductType } from "../ProductCardComponent";
import { ProductCardDetailComponent } from "./ProductDetailComponent";
import useSWR from 'swr'

const fetcher = (...args:ProductType[]) => fetch(...args).then(res => res.json())

type ProductIdType = {
  proId: number
}

export default function UseSWRProductDetailComponent({proId}:ProductIdType) {
 
  const { data, error, isLoading } = useSWR(`${process.env.NEXT_PUBLIC_DUMMY_BASE_URL}/products/${proId}`, fetcher)
  if (error) return <div style={{color:'grey', textAlign:'center', fontSize:'2.5em', fontWeight:'bold', fontFamily:'Consolas', marginBottom:'30%'}}>Failed to load</div>
  if (isLoading) return <div style={{color:'grey', textAlign:'center', fontSize:'2.5em', fontWeight:'bold', fontFamily:'Consolas', marginBottom:'30%'}}>Loading...</div>

  return (
    <ProductCardDetailComponent
      images={data.images}
      title={data.title}
      description={data.description}
      price={data.price} />
  )
}