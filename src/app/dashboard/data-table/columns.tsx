"use client"

import { createColumnHelper } from "@tanstack/react-table"
import { ArrowUpDown, Pencil, Trash2 } from "lucide-react"
import Image from "next/image"

import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { type DataTableFeatures } from "./data-table-features"

export type ProductTableType = {
  id: number
  sku: string
  title: string
  price: number
  category: string
  images: string[]
  stock: number
}

const columnHelper = createColumnHelper<DataTableFeatures, ProductTableType>()

interface GetColumnsProps {
  onEdit: (product: ProductTableType) => void
  onDelete: (product: ProductTableType) => void
}

export function getColumns({ onEdit, onDelete }: GetColumnsProps) {
  return columnHelper.columns([
    // 1. Select Row Checkbox
    columnHelper.display({
      id: "select",
      header: ({ table }) => (
        // <Checkbox
        //   checked={
        //     table.getIsAllPageRowsSelected() ||
        //     (table.getIsSomePageRowsSelected() && "indeterminate")
        //   }
        //   onCheckedChange={(value) => table.toggleAllPageRowsSelected(!!value)}
        //   aria-label="Select all"
        // />
        <Checkbox
          checked={table.getIsAllPageRowsSelected()}
          indeterminate={
            table.getIsSomePageRowsSelected() && !table.getIsAllPageRowsSelected()
          }
          onCheckedChange={(value) => table.toggleAllPageRowsSelected(!!value)}
          aria-label="Select all"
        />
      ),
      cell: ({ row }) => (
        <Checkbox
          checked={row.getIsSelected()}
          onCheckedChange={(value) => row.toggleSelected(!!value)}
          aria-label="Select row"
        />
      ),
      enableSorting: false,
      enableHiding: false,
    }),

    // 2. SKU (Sortable + Searchable)
    columnHelper.accessor("sku", {
      header: ({ column }) => (
        <Button
          variant="ghost"
          className="-ml-3"
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
        >
          SKU
          <ArrowUpDown className="ml-2 h-4 w-4" />
        </Button>
      ),
      filterFn: (row, columnId, filterValue) =>
        String(row.getValue(columnId))
          .toLowerCase()
          .includes(String(filterValue).toLowerCase()),
    }),

    // 3. Image
    columnHelper.accessor("images", {
      header: "Image",
      enableSorting: false,
      cell: ({ row }) => {
        const images: string[] = row.getValue("images")
        const imageOne = images?.[0]
        if (!imageOne) return null

        return (
          <Image
            src={imageOne}
            width={50}
            height={50}
            alt={row.original.title}
            className="h-12 w-12 rounded object-contain"
          />
        )
      },
    }),

    // 4. Name (Sortable + Searchable)
    columnHelper.accessor("title", {
      header: ({ column }) => (
        <Button
          variant="ghost"
          className="-ml-3"
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
        >
          Name
          <ArrowUpDown className="ml-2 h-4 w-4" />
        </Button>
      ),
      filterFn: (row, columnId, filterValue) =>
        String(row.getValue(columnId))
          .toLowerCase()
          .includes(String(filterValue).toLowerCase()),
    }),

    // 5. Price (Sortable + Searchable)
    columnHelper.accessor("price", {
      header: ({ column }) => (
        <div className="text-right">
          <Button
            variant="ghost"
            onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
          >
            Price
            <ArrowUpDown className="ml-2 h-4 w-4" />
          </Button>
        </div>
      ),
      cell: ({ row }) => {
        const amount = parseFloat(row.getValue("price"))
        const formatted = new Intl.NumberFormat("en-US", {
          style: "currency",
          currency: "USD",
        }).format(amount)

        return <div className="text-right font-medium">{formatted}</div>
      },
      filterFn: (row, columnId, filterValue) =>
        String(row.getValue(columnId)).includes(String(filterValue)),
    }),

    // 6. Category (Sortable + Exact Category Filter)
    columnHelper.accessor("category", {
      header: ({ column }) => (
        <Button
          variant="ghost"
          className="-ml-3"
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
        >
          Category
          <ArrowUpDown className="ml-2 h-4 w-4" />
        </Button>
      ),
      filterFn: (row, columnId, filterValue) => {
        if (!filterValue || filterValue === "all") return true
        return row.getValue(columnId) === filterValue
      },
    }),

    // 7. Stock Amount (Sortable + Searchable)
    columnHelper.accessor("stock", {
      header: ({ column }) => (
        <Button
          variant="ghost"
          className="-ml-3"
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
        >
          Stock Amount
          <ArrowUpDown className="ml-2 h-4 w-4" />
        </Button>
      ),
      filterFn: (row, columnId, filterValue) =>
        String(row.getValue(columnId)).includes(String(filterValue)),
    }),

    // 8. Actions (Update & Delete)
    columnHelper.display({
      id: "actions",
      header: "Actions",
      cell: ({ row }) => {
        const product = row.original
        return (
          <div className="flex items-center gap-1">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => onEdit(product)}
              title="Update product"
            >
              <Pencil className="h-4 w-4 text-muted-foreground" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => onDelete(product)}
              title="Delete product"
            >
              <Trash2 className="h-4 w-4 text-red-500" />
            </Button>
          </div>
        )
      },
    }),
  ])
}