const board = require("../Models/Board");
const column = require("../Models/Column");

const DEFAULT_COLUMN=["Applied","OA","Interview","Offer","Reject"];
const createdefaultboard=async(userId)=>{
    const Board = await board.create({
        title:"Placement 2027",
        owner:userId,
    })
    console.log("Board:",Board);
    const Column = DEFAULT_COLUMN.map((name,index)=>({
        board:Board._id,
        title:name,
        position:index,
    }))
    await column.insertMany(Column);
    return Board;
}
const createdefaultcolumn=async(boardId)=>{
     const Column = DEFAULT_COLUMN.map((name,index)=>({
        board:boardId,
        title:name,
        position:index,
    }))
    await column.insertMany(Column);
}
module.exports = {
    createdefaultboard,
    createdefaultcolumn,
}