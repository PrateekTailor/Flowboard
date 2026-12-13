import { useEffect, useState } from "react";
import { addtaskapi, deletetaskapi, getboard, movetask } from "../Api/client";

export const useBoard =(boardId)=>{
    const [board,setboard] = useState(null);
    const [loading,setloading] = useState(false);
    const [error,seterror] = useState(null);

    useEffect(()=>{
        setloading(true)
        getboard(boardId)
        .then((data)=> setboard(data))
        .catch((err)=>seterror(err))
        .finally(()=>setloading(false))
    },[boardId]);

    const deletetaskaction = async(taskId)=>{
        await deletetaskapi(boardId,taskId);

        setboard((prev)=>({
            ...prev,
            columns:prev.columns.map((col)=>({
                ...col,
                tasks:col.tasks.filter((t)=>t._id !== taskId),
            }))
        }))
    }

    const addtaskaction = async(columnId,data)=>{
        const task = await addtaskapi(boardId,{column:columnId, ...data})
        setboard((prev)=>({
            ...prev,
            columns:prev.columns.map((col)=>
                col._id === columnId ? {...col,tasks:[...col.tasks,task]}:col
            )
        }))
    }
    const movetaskaction = async (taskId,columnId)=> {
        const move = await movetask(boardId,columnId,taskId);

        setboard((prev)=>({
            ...prev,
            columns: prev.columns.map((col)=>({
                ...col,
                tasks:col.tasks.filter((t)=>t._id!==taskId)
            }))
            .map((col)=>
                col._id === columnId ? {...col , tasks:[...col.tasks,move]}:col
            ),
        }))
    }
    return {board , loading , error , deletetaskaction,addtaskaction,movetaskaction};
}

