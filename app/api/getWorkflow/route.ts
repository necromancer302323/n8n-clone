import { NextRequest, NextResponse } from "next/server";
import {prisma} from "@/db"
export async function POST(req:NextRequest) {
    const body = await req.json();
    try{
      const workflow=await prisma.workflow.findFirst({
        where:{
          id:body.id
        },
        select:{
          nodes:true,
          edges:true
        }
      })
      if(workflow){
       return NextResponse.json(workflow);
      }else{
        return NextResponse.json(null)
      }
    }catch (err){
        console.log(err)
        return NextResponse.json({
            message:"an error has occured"
        })
    }
}