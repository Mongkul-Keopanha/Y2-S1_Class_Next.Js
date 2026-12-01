"use client"

import React, { useEffect, useState } from 'react'
import { ProductCardComponent, ProductType } from './ProductCardComponent';

type CategoryType = {
    category: string
}

export default async function RecommandationCategories({category}: CategoryType) {
  
    const [products, setProduct] = useState<ProductType[]>([]);
    useEffect(()=> {
        async function fetchRecommandationCategory() {
            const res = await fetch(`${process.env.NEXT_PUBLIC_DUMMY_}/products/category/${category}`)
            const products = await res.json();
            setProduct(products);
        }

        fetchRecommandationCategory();
    }, []);

    console.log("=> Category: "+ category);

    return (
    <>
        {
            products.map((pro)=> {
                <ProductCardComponent
                    images={pro.images}
                    title={pro.title}
                    description={pro.description}
                    price={pro.price}
                />
            })
        }
    </>
  )
}
