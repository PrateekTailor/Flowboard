const { default: mongoose } = require("mongoose");
const board = require("../Models/Board");
const Column = require("../Models/Column");
const Task  = require("../Models/Task");
const { createdefaultboard, createdefaultcolumn } = require("../utils/defaultboard");

async function BoardFinding(req, res) {
  try {
    const Board = await board.find({ owner: req.user._id });
    res.json(Board);
  } catch (error) {
    console.log(error);
    res.json({ message: "findout some error" });
  }
}
async function BoardFindingbyid(req, res) {
  try {
    const BoardId = req.params.id;
    if(!mongoose.isValidObjectId(BoardId)){
      return res.status(400).json({message:"Invalid board Id"});
    }
    const Board = await board.findOne({ _id: BoardId, owner: req.user._id });
    if (!Board) {   
     return res.status(404).json({ message: "Board is not found!" });
    }
    const column = await Column.find({ board: Board._id }).sort({
      position: 1,
    });
    const task = await Task.find({ board: Board._id });

    const columnwithtask = column.map((col) => ({
      _id: col._id,
      title: col.title,
      tasks: task.filter((t) => String(t.column) === String(col._id)),
    }));
    return res.json({
      board: { _id: Board._id, title: Board.title },
      columns: columnwithtask,
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "server error.." });
  }
}
async function Createtask(req,res) {
    try {
    const BoardId = req.params.id;

     if(!mongoose.isValidObjectId(BoardId)){
      return res.status(400).json({message:"Invalid board Id"});
    }
    const {column,role,tags,duedate,} = req.body;
    const company = req.body.company?.trim();
    const title = req.body.title?.trim();
    const Board = await board.findOne({_id:BoardId,owner:req.user._id});
    if(!Board){
        return res.status(401).json({message:"board is not found"});
    }
    const col = await Column.findOne({_id:column,board:Board._id});
    if(!col){
        return res.status(401).json({message:"column is not found"});
    }
    const count  = await Task.countDocuments({column:col._id});
    const task = await Task.create({
        board:Board._id,
        column:col._id,
        company:company,
        title:title,
        duedate:duedate || undefined,
        tags:tags || [],
        position:count,
    })
    res.status(201).json(task);
    } catch (error) {
     console.log(error);
    return res.status(401).json({message:"server error occurs please check your server..."});
    }
}
async function Deletetask(req,res) {
  const boardid = req.params.id;
  const taskid = req.params.taskId;
  if(!mongoose.isValidObjectId(boardid)){
    return res.status(400).json({message:"boardid are wrong"});
  }
  const Board = await board.findOne({_id:boardid,owner:req.user._id});
  if(!Board){
    return res.status(401).json({message:"board are not found"});
  }
  const deletetask = await Task.findOneAndDelete({_id:taskid , board:boardid});
  if(!deletetask){
    return res.status(401).json({message:"deletetask are not found"});
  }
  return res.json({message:"task would be delete",_id:taskid})
}
async function CreateBoard(req,res) {
  try{
    const {title} = req.body;
    if(!title){
      return res.status(401).json({message:"Board title are not filled"})
    }
    const newboard = await board.create({
      title:title.trim(),
      owner:req.user._id,
    })
    await createdefaultcolumn(newboard._id);
    return res.status(201).json(newboard);
  }
  catch(error){
    return res.status(401).json({message:"error to create new board "})
  }
}
module.exports = {
    BoardFinding,
    BoardFindingbyid,
    Createtask,
    CreateBoard,
    Deletetask,
};
