
'use client'

import { ProductCardDetailComponent } from "./ProductDetailComponent";
import useSWR from 'swr'

const fetcher = (url:string) => fetch(url).then(res => res.json())

type ProductIdType = {
  proId: number
}

export default function ProductDetailUseSWRComponent({proId}:ProductIdType) {
  console.log(`===> ProductId in detail: `, proId)
 
  const { data, error, isLoading } = 
  useSWR(`/api/products/${proId}`, fetcher)

  if (error) return <div style={{color:'grey', textAlign:'center', fontSize:'2.5em', fontWeight:'bold', fontFamily:'Consolas', marginBottom:'30%'}}>failed to load</div>
  if (isLoading) return <div style={{color:'grey', textAlign:'center', fontSize:'2.5em', fontWeight:'bold', fontFamily:'Consolas', marginBottom:'30%'}}>loading...</div>

  return (
    <ProductCardDetailComponent
      images={data.images}
      title={data.title}
      description={data.description}
      price={data.price} />
  )
}

