
import DisplayProductDetailComponent from "@/components/products/details/DisplayProductDetailComponent";
import UseSWRProductDetailComponent from "@/components/products/details/UseSWRDisplayProductDetailComponent";

const getSingleProduct = (proId: number) => 
  fetch(`${process.env.DUMMY_BASE_URL}/products/${proId}`)
  .then(data => data.json())
  .then(product => product)
  .catch(error => error)

export default async function ProductDetailPage({
  params
}:{
   params: Promise<{id: number}>
}) {
  const {id} = await params;
  console.log(`ProductId = `, id)

  const singleProduct = getSingleProduct(id);
  console.log(`==> single product: `, singleProduct);

  return (
    <DisplayProductDetailComponent product={singleProduct}/>

    // <UseSWRProductDetailComponent proId={id}/>
  )
}