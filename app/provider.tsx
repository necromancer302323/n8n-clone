"use client"
import { ReactFlowProvider } from "@xyflow/react";
import { SessionProvider } from "next-auth/react";
import {
  RecoilRoot,
} from 'recoil';
 export default function Provider({children}:{children:React.ReactNode}){
    return<SessionProvider>
         <RecoilRoot>
         <ReactFlowProvider>
        {children} 
         </ReactFlowProvider>
         </RecoilRoot>
    </SessionProvider>
 }