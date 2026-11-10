'use client'

import { use } from "react"
import { ProductType } from "../ProductCardComponent"
import { ProductCardDetailComponent } from "./ProductDetailComponent";

export default function DisplayProductDetailComponent({
  product
}: {
  product: Promise<ProductType>
}) {

  const { images, title, description, price } = use(product);
  // console.log("Images ", images)
  return (
    <ProductCardDetailComponent
      images={images}
      title={title}
      description={description}
      price={price} />
  )
}