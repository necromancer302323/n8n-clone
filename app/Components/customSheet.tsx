import { Button } from "@/components/ui/button"
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import {
  Table,
  TableBody,
  TableCell,
  TableRow,
} from "@/components/ui/table"
import { nodesState } from "@/store/atom";
import { useRecoilState } from "recoil";
export default function CustomSheet({title,options}:{title:string,options:string[]}){
    return<div>
    <Sheet>
  <SheetTrigger className="text-[6px] p-0.5  rounded-xs shadow-2xl  hover:cursor-pointer hover:bg-slate-50 ">edit</SheetTrigger>
  <SheetContent className=" h-full min-w-fit">
    <SheetHeader >
      <SheetTitle>Please chose a way to trigger/start the workflow</SheetTitle>
    </SheetHeader>
    <Table>
 
  <TableBody className="flex flex-col break-words">
    <TableRow className="rounded-xl hover:cursor-pointer p-5 pl-0">
      <TableCell className="font-light text-lg" >On click</TableCell>
      <TableCell className="text-xs text-slate-500 font-light ">triggers the workflow when the trigger is clicked</TableCell>
    </TableRow>
     <TableRow className="rounded-xl hover:cursor-pointer  p-5 pl-0 wrap-break-word">
      <TableCell className="font-light text-lg  ">webhook listener</TableCell>
      <TableCell className=" text-xs text-slate-500 font-light ">triggers the workflow when the webhook is hit</TableCell>
    </TableRow>
  </TableBody>
</Table>
            <Button className="m-5">Save</Button>
  </SheetContent>
</Sheet>
</div> 
}