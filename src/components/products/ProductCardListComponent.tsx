'use client'

import { useEffect, useState } from "react";
import { ProductCardComponent } from "./ProductCardComponent";

export default function ProductCardListComponents() {
    const [products, setProduct] = useState([]);

    // Create effect for side-effect (api, web, socket)
    useEffect(()=> {
        // write the API fetching logic here
        async function fetchData() {
            const res = await fetch(`${process.env.NEXT_PUBLIC_DUMMY_BASE_URL}/products`);
            const data = await res.json();  // convert from JSON to JavaScript object
            console.log(data);
            setProduct(data.products);
        }
        // Call the fetching function
        fetchData();
    }, []);

    return (
        <section className="container grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 p-8 gap-8 mx-auto">
            {
                products?.map(({images, title, description, price}) => (
                    <ProductCardComponent
                        key={title}
                        images={images}
                        title={title}
                        description={description}
                        price={price} />
                ))
            }
        </section>
    );
}
