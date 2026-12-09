"use client"

import * as React from "react"
import {
  useTable,
  type ColumnFiltersState,
  type PaginationState,
  type RowSelectionState,
  type SortingState,
} from "@tanstack/react-table"
import { Trash2, X } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

import { getColumns, type ProductTableType } from "./columns"
import { features } from "./data-table-features"

interface DataTableProps {
  data: ProductTableType[]
}

const SEARCH_FIELDS = [
  { value: "title", label: "Name" },
  { value: "sku", label: "SKU" },
  { value: "price", label: "Price" },
  { value: "stock", label: "Stock Amount" },
] as const

export function DataTable({ data: initialData }: DataTableProps) {
  // រក្សាទុក data ក្នុង state ដើម្បីឱ្យ Update / Delete បង្ហាញលទ្ធផលភ្លាមៗ
  const [tableData, setTableData] = React.useState<ProductTableType[]>(initialData)

  // Table states
  const [sorting, setSorting] = React.useState<SortingState>([])
  const [columnFilters, setColumnFilters] = React.useState<ColumnFiltersState>([])
  const [rowSelection, setRowSelection] = React.useState<RowSelectionState>({})
  const [pagination, setPagination] = React.useState<PaginationState>({
    pageIndex: 0,
    pageSize: 12,
  })

  // Search & Filter controls
  const [searchField, setSearchField] = React.useState<string>("title")
  const [searchValue, setSearchValue] = React.useState<string>("")
  const [selectedCategory, setSelectedCategory] = React.useState<string>("all")

  // Update Modal state
  const [editingProduct, setEditingProduct] = React.useState<ProductTableType | null>(null)
  const [editForm, setEditForm] = React.useState({
    title: "",
    price: "",
    stock: "",
    category: "",
  })
  const [isSaving, setIsSaving] = React.useState(false)

  // ទាញយកបញ្ជី Category ទាំងអស់ដោយមិនជាន់គ្នា
  const categories = React.useMemo(() => {
    const unique = Array.from(new Set(tableData.map((item) => item.category)))
    return unique.sort()
  }, [tableData])

  // បើកផ្ទាំងកែទំនិញ
  const handleEditClick = React.useCallback((product: ProductTableType) => {
    setEditingProduct(product)
    setEditForm({
      title: product.title,
      price: String(product.price),
      stock: String(product.stock),
      category: product.category,
    })
  }, [])

  // លុបទំនិញ ១ ជួរ
  const handleDeleteClick = React.useCallback(async (product: ProductTableType) => {
    setTableData((prev) => prev.filter((item) => item.id !== product.id))
    // ហៅ DummyJSON DELETE API (optional demo)
    try {
      await fetch(`https://dummyjson.com/products/${product.id}`, {
        method: "DELETE",
      })
    } catch (error) {
      console.error("Delete failed:", error)
    }
  }, [])

  // រក្សាទុកការកែប្រែទំនិញ
  const handleSaveEdit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!editingProduct) return

    setIsSaving(true)
    const updatedProduct: ProductTableType = {
      ...editingProduct,
      title: editForm.title,
      price: parseFloat(editForm.price) || 0,
      stock: parseInt(editForm.stock, 10) || 0,
      category: editForm.category,
    }

    try {
      await fetch(`https://dummyjson.com/products/${editingProduct.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: updatedProduct.title,
          price: updatedProduct.price,
          stock: updatedProduct.stock,
          category: updatedProduct.category,
        }),
      })
    } catch (error) {
      console.error("Update failed:", error)
    }

    setTableData((prev) =>
      prev.map((item) => (item.id === updatedProduct.id ? updatedProduct : item))
    )
    setIsSaving(false)
    setEditingProduct(null)
  }

  const columns = React.useMemo(
    () =>
      getColumns({
        onEdit: handleEditClick,
        onDelete: handleDeleteClick,
      }),
    [handleEditClick, handleDeleteClick]
  )

  const table = useTable({
    features,
    data: tableData,
    columns,
    state: {
      sorting,
      columnFilters,
      rowSelection,
      pagination,
    },
    onSortingChange: setSorting,
    onColumnFiltersChange: setColumnFilters,
    onRowSelectionChange: setRowSelection,
    onPaginationChange: setPagination,
  })

  // អាប់ដេត Filter នៅពេលវាយ Search ឬប្តូរ Search Field
  React.useEffect(() => {
    const nextFilters: ColumnFiltersState = []
    if (searchValue.trim() !== "") {
      nextFilters.push({ id: searchField, value: searchValue })
    }
    if (selectedCategory !== "all") {
      nextFilters.push({ id: "category", value: selectedCategory })
    }
    setColumnFilters(nextFilters)
    setPagination((prev) => ({ ...prev, pageIndex: 0 }))
  }, [searchField, searchValue, selectedCategory])

  // លុបជួរទាំងអស់ដែលបានធីក (Bulk Delete)
  const selectedRows = table.getFilteredSelectedRowModel().rows
  const handleDeleteSelected = () => {
    const selectedIds = new Set(selectedRows.map((r) => r.original.id))
    setTableData((prev) => prev.filter((item) => !selectedIds.has(item.id)))
    setRowSelection({})
  }

  const currentSearchLabel =
    SEARCH_FIELDS.find((f) => f.value === searchField)?.label ?? "Name"
  const pageCount = Math.max(table.getPageCount(), 1)

  return (
    <div className="space-y-4">
      {/* Toolbar: Search + Search By + Category Filter + Bulk Delete */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          {/* Search Input */}
          <div className="relative w-64">
            <Input
              placeholder={`Search by ${currentSearchLabel}...`}
              value={searchValue}
              onChange={(e) => setSearchValue(e.target.value)}
              className="pr-8"
            />
            {searchValue && (
              <button
                type="button"
                onClick={() => setSearchValue("")}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                aria-label="Clear search"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          {/* Search Field Selector */}
          <Select
            value={searchField}
            onValueChange={(value) => {
              if (value) setSearchField(value)
            }}
          >
            <SelectTrigger className="w-[150px]">
              <SelectValue placeholder="Search by" />
            </SelectTrigger>
            <SelectContent>
              {SEARCH_FIELDS.map((field) => (
                <SelectItem key={field.value} value={field.value}>
                  {field.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          {/* Category Filter */}
          <Select
            value={selectedCategory}
            onValueChange={(value) => {
              if (value) setSelectedCategory(value)
            }}
          >
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="All categories" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All categories</SelectItem>
              {categories.map((cat) => (
                <SelectItem key={cat} value={cat}>
                  {cat}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* បង្ហាញប៊ូតុងលុបពេលមានធីកជួរ */}
        {selectedRows.length > 0 && (
          <Button
            variant="destructive"
            size="sm"
            onClick={handleDeleteSelected}
          >
            <Trash2 className="mr-2 h-4 w-4" />
            Delete Selected ({selectedRows.length})
          </Button>
        )}
      </div>

      {/* Data Table */}
      <div className="overflow-hidden rounded-md border">
        <Table>
          <TableHeader>
            {table.getHeaderGroups().map((headerGroup) => (
              <TableRow key={headerGroup.id}>
                {headerGroup.headers.map((header) => (
                  <TableHead key={header.id}>
                    {header.isPlaceholder ? null : (
                      <table.FlexRender header={header} />
                    )}
                  </TableHead>
                ))}
              </TableRow>
            ))}
          </TableHeader>
          <TableBody>
            {table.getRowModel().rows?.length ? (
              table.getRowModel().rows.map((row) => (
                <TableRow
                  key={row.id}
                  data-state={row.getIsSelected() && "selected"}
                >
                  {row.getVisibleCells().map((cell) => (
                    <TableCell key={cell.id}>
                      <table.FlexRender cell={cell} />
                    </TableCell>
                  ))}
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={columns.length} className="h-24 text-center">
                  No results.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>

      {/* Bottom Pagination Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 py-2">
        <div className="text-sm text-muted-foreground">
          Page {pagination.pageIndex + 1} of {pageCount}
          {selectedRows.length > 0 && (
            <span className="ml-3">
              ({selectedRows.length} of {table.getFilteredRowModel().rows.length} row(s) selected)
            </span>
          )}
        </div>

        <div className="flex items-center gap-2">
          <Select
            value={String(pagination.pageSize)}
            onValueChange={(value) => {
              if (value) {
                setPagination({ pageIndex: 0, pageSize: Number(value) })
              }
            }}
          >
            <SelectTrigger className="w-[120px]">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {[5, 10, 12, 20, 50].map((size) => (
                <SelectItem key={size} value={String(size)}>
                  {size} per page
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Button
            variant="outline"
            size="sm"
            onClick={() => table.previousPage()}
            disabled={!table.getCanPreviousPage()}
          >
            Previous
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => table.nextPage()}
            disabled={!table.getCanNextPage()}
          >
            Next
          </Button>
        </div>
      </div>

      {/* Update Product Dialog */}
      <Dialog
        open={!!editingProduct}
        onOpenChange={(open) => {
          if (!open) setEditingProduct(null)
        }}
      >
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>Update product</DialogTitle>
            <DialogDescription>{editingProduct?.sku}</DialogDescription>
          </DialogHeader>

          <form onSubmit={handleSaveEdit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="edit-title">Name</Label>
              <Input
                id="edit-title"
                value={editForm.title}
                onChange={(e) =>
                  setEditForm((prev) => ({ ...prev, title: e.target.value }))
                }
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="edit-price">Price</Label>
              <Input
                id="edit-price"
                type="number"
                step="0.01"
                value={editForm.price}
                onChange={(e) =>
                  setEditForm((prev) => ({ ...prev, price: e.target.value }))
                }
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="edit-stock">Stock Amount</Label>
              <Input
                id="edit-stock"
                type="number"
                value={editForm.stock}
                onChange={(e) =>
                  setEditForm((prev) => ({ ...prev, stock: e.target.value }))
                }
                required
              />
            </div>

            <div className="space-y-2">
              <Label>Category</Label>
              <Select
                value={editForm.category}
                onValueChange={(value) => {
                  if (value) {
                    setEditForm((prev) => ({ ...prev, category: value }))
                  }
                }}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select category" />
                </SelectTrigger>
                <SelectContent>
                  {categories.map((cat) => (
                    <SelectItem key={cat} value={cat}>
                      {cat}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <DialogFooter>
              <Button
                type="button"
                variant="outline"
                onClick={() => setEditingProduct(null)}
              >
                Cancel
              </Button>
              <Button type="submit" disabled={isSaving}>
                {isSaving ? "Saving..." : "Save"}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  )
}