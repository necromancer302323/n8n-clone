"use client";
import { useState, useCallback, useEffect } from "react";
import {
  ReactFlow,
  applyNodeChanges,
  applyEdgeChanges,
  addEdge,
  Background,
  BackgroundVariant,
} from "@xyflow/react";
import "@xyflow/react/dist/style.css";
import React from "react";
import {
  type BuiltInNode,
  type NodeProps,
  Handle,
  Position,
} from "@xyflow/react";
import axios from "axios";
import { useSession } from "next-auth/react";
import { useParams } from "next/navigation";
import { Params } from "next/dist/server/request/params";
import CustomSheet from "@/app/Components/customSheet";

const BiDirectionalTrigger = ({ data }: NodeProps<BuiltInNode>) => {
    const params = useParams();
  return (
    <div onClick={async()=>{
      if(params.workflowId){
     const res= await axios.post("http://localhost:3000/api/engine",{
        id:params.workflowId[0],
      })
      console.log(res.data)
    }
    }}>

    <div className=" pl-5 pb-5 text-sm font-light bg-white border rounded-r-xl rounded-l-4xl " onClick={()=>{
    }}>
         <div className="flex w-full pr-2 justify-end">
        <CustomSheet title="" options={[""]}></CustomSheet>
      </div>
      <div className="pr-5">
      {data?.label}
      </div>
      <Handle type="source" position={Position.Right} id="right" />
    </div>

    </div>  );
};

const BiDirectionalNodes = ({ data }: NodeProps<BuiltInNode>) => {
  return (
    <div className=" pl-3 pb-5 pr-3 text-sm font-light bg-white border rounded-lg ">
       <div className="flex w-full  justify-end">
        <CustomSheet title="" options={[""]}></CustomSheet>
      </div>
      {data?.label}
      <Handle type="source" position={Position.Right} id="right" />
      <Handle type="target" position={Position.Left} id="left" />
    </div>
  );
};

const nodeTypes = {
  bidirectionalTrigger: BiDirectionalTrigger,
  BiDirectionalNodes: BiDirectionalNodes,
};

const initialNodes = [
  {
    id: "1",
    position: { x: -200, y: 0 },
    data: { label: "start" },
    type: "bidirectionalTrigger",
    sourcePosition: Position.Right,
    targetPosition: Position.Left,
    triggerType:"onclick"
  },
  {
    id: "2",
    position: { x: 0, y: 0 },
    data: { label: "Node 2" },
    type: "BiDirectionalNodes",
    metadata:"https://webhook.site/7bfcf1bf-456a-4116-b9c4-cd89a2030825"
  },
];

const initialEdges = [{ id: "1", source: "1", target: "2" }];

export default function App() {
  const [nodes, setNodes] = useState(initialNodes);
  const [edges, setEdges] = useState(initialEdges);
  const session = useSession();
  const params = useParams();
  if (params.workflowId) {
    useEffect(() => {
      getWorkflow(params);
    }, []);
  }
  async function getWorkflow(params: Params) {
    if(params.workflowId){
    const res = await axios.post("http://localhost:3000/api/getWorkflow", {
      id: params.workflowId[0],
    });
    if (res.data) {
      setNodes(JSON.parse(res.data.nodes));
      setEdges(JSON.parse(res.data.edges));
    }
  }
  }
  const onNodesChange = useCallback(
    (changes: any) =>
      setNodes((nodesSnapshot) => applyNodeChanges(changes, nodesSnapshot)),
    []
  );
  const onEdgesChange = useCallback(
    (changes: any) =>
      setEdges((edgesSnapshot) => applyEdgeChanges(changes, edgesSnapshot)),
    []
  );
  const onConnect = useCallback(
    (params: any) =>
      setEdges((edgesSnapshot) => addEdge(params, edgesSnapshot)),
    []
  );

  return (
    <div>
      <div className="flex justify-between w-full">
        <div
          className=" p-10 w-fit"
          onClick={() => {
            console.log("hello");
            const Id = nodes.length + 1;
            setNodes((prev: any) => [
              ...prev,
              {
                id: Id.toString(),
                position: { x: nodes[nodes.length-1].position.x+200, y:nodes[nodes.length-1].position.y },
                data: { label: `Node ${Id}` },
                type: "BiDirectionalNodes",
                metadata:""
              },
            ]);
            setEdges((prev:any)=>[
              ...prev,
              {
              id: Id.toString(),
              source:(Id-1).toString(),
              target:Id.toString()
            }])
          }}
        >
          Add node
        </div>
        <div
          className=" p-10 w-fit"
          onClick={async () => {
            if(params.workflowId){
            const res = await axios.post(
              "http://localhost:3000/api/saveWorkflow",
              {
                nodes: JSON.stringify(nodes),
                edges: JSON.stringify(edges),
                userID: session.data?.user?.email,
                id: params.workflowId[0],
              }
            );
            console.log(res.data);
          }
          }}
        >
          save
        </div>
      </div>
      <div style={{ width: "100vw", height: "100vh" }}>
        <ReactFlow
     
          nodes={nodes}
          edges={edges}
          nodeTypes={nodeTypes}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          onConnect={onConnect}
          fitView
          zoomOnScroll
          panOnDrag
        >
          <Background
            variant={BackgroundVariant.Dots}
            gap={10}
            size={1}
            color="#ccc"
          />
        </ReactFlow>
      </div>
    </div>
  );
}
