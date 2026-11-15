import ProductCardListComponents from '@/components/products/ProductCardListComponent';
import ProductCardComponent from '@/components/products/UseHookProductCardListComponent';
import { Suspense } from 'react';
// import ProductCardListComponent from '@/components/products/ProductCardListComponent';

const getAllProducts = ()=>
  fetch(`${process.env.DUMMY_BASE_URL}/products`)
    .then(data => data.json())
    .then(pros => pros.products)
    .catch(err => err);

export default function productPage() {
  const productList = getAllProducts();

  return (
    // <ProductCardListComponent />
    <Suspense fallback={<div style={{color:'grey', textAlign:'center', fontSize:'2.5em', fontWeight:'bold', fontFamily:'Consolas', marginBottom:'30%'}}>Thinking...</div>}>
      <ProductCardListComponents />
      {/* <ProductCardComponent product={productList} /> */}
    </Suspense>
  );
}
