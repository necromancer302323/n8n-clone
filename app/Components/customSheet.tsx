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
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
export default function CustomSheet({title,options}:{title:string,options:string[]}){
    return<div className="">
    <Sheet>
  <SheetTrigger className="text-[6px] p-0.5  rounded-xs shadow-2xl  hover:cursor-pointer hover:bg-slate-50 ">edit</SheetTrigger>
  <SheetContent className=" h-full w-full ">
    <SheetHeader >
      <SheetTitle>Please chose a way to trigger/start the workflow</SheetTitle>
    </SheetHeader>
    <Table>
 
  <TableBody>
    <TableRow className="rounded-xl w-0.5  hover:cursor-pointer ">
      <TableCell className="font-light text-lg  ">On click</TableCell>
      <TableCell className="text-xs text-slate-500 font-light">triggers the workflow when the triger is clicked</TableCell>
    </TableRow>
  </TableBody>
</Table>
            <Button className="m-5">Save</Button>
  </SheetContent>
</Sheet>
</div> 
}