import { NextRequest, NextResponse } from "next/server";
import {prisma} from "@/db"
import axios from "axios";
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
           const parsedData= JSON.parse(workflow.nodes)
        for(let i=0;i<workflow.nodes.length;i++){
            if(i==1){
        await axios.get(parsedData[i].metadata);
            }
        }
       return NextResponse.json("done workflow")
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