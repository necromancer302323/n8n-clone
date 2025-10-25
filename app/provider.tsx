"use client"
import { ReactFlowProvider } from "@xyflow/react";
import { SessionProvider } from "next-auth/react";

 export default function Provider({children}:{children:React.ReactNode}){
    return<SessionProvider>
         <ReactFlowProvider>
        {children}
                    
         </ReactFlowProvider>
    </SessionProvider>
 }