import { use } from "react";
import { ProductCardComponent, ProductType } from "./ProductCardComponent";
import Link from "next/link";

export default function UseHookProductCardListComponent({
    product
} : {
    product: Promise<ProductType[]>
}) {

    const products = use(product);

  return (
    <section className="container grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 p-8 gap-8 mx-auto">
      {
        products?.map(({ images, title, description, price, id }) => (
          <Link key={id} href={`/products/${id}`}>
            <ProductCardComponent
              images={images}
              title={title}
              description={description}
              price={price}
            />
          </Link>
        ))
      }
    </section>
  );
}
