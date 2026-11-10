import UseSWRProductDetailComponent from "@/components/products/details/UseSWRDisplayProductDetailComponent";

import {
  Dialog,
  DialogContent,
} from "@/components/ui/dialog"


export default async function ModalProduct({
  params
}:{
   params: Promise<{id: number}>
}) {
  const {id} = await params;

  return (
  
     <Dialog
     open
     >
        <DialogContent className="sm:max-w-sm" >
          <UseSWRProductDetailComponent proId={id}/>
        </DialogContent>
    </Dialog>
  )
}
