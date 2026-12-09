import { Suspense } from "react"
import { type ProductTableType } from "./columns"
import { DataTable } from "./data-table"

async function getData(): Promise<{ products: ProductTableType[] }> {
  const response = await fetch(`${process.env.DUMMY_BASE_URL}/products?limit=0`)
  const productData = await response.json()
  return productData
}

async function ProductTableSection() {
  const data = await getData()
  return <DataTable data={data?.products ?? []} />
}

export default function DemoPage() {
  return (
    <div className="container mx-auto py-10">
      <Suspense fallback={<div className="py-10 text-center">Loading products...</div>}>
        <ProductTableSection />
      </Suspense>
    </div>
  )
}