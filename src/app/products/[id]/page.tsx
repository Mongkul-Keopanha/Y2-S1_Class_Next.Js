
import DisplayProductDetailComponent from "@/components/products/details/DisplayProductDetailComponent";
import UseSWRProductDetailComponent from "@/components/products/details/UseSWRProductDetailComponent";
import RecommandationCategories from "@/components/products/RecommandationCategories";

const getSingleProduct = (proId: number) => 
  fetch(`${process.env.DUMMY_BASE_URL}/products/${proId}`)
  .then(data => data.json())
  .then(product => product)
  .catch(error => error)

export default async function ProductDetailPage({
  params, searchParams
}:{
   params: Promise<{id: number}>, 
   searchParams: Promise<{ [key: string]: string}>
}) {
  const {id} = await params;
  console.log(`ProductId = `, id)

  const singleProduct = getSingleProduct(id);
  console.log(`==> single product: `, singleProduct);

  const {category} = await searchParams;

  return (
    <section>
      <h1>Category: {category}</h1>
      <DisplayProductDetailComponent product={singleProduct}/>

      {/* <h1>Recommandation Products</h1>
      <RecommandationCategories category={category} /> */}

    {/* <UseSWRProductDetailComponent proId={id}/> */}
    </section>
  )
}