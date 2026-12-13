const  mongoose  = require("mongoose");
const Board = require("../Models/Board");
const Column = require("../Models/Column");
const Task  = require("../Models/Task");
const { createdefaultboard, createdefaultcolumn } = require("../utils/defaultboard");


async function BoardFinding(req, res) {
  try {
    const board = await Board.find({ owner: req.user._id });
    res.json(board);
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
    const board = await Board.findOne({ _id: BoardId, owner: req.user._id });
    if (!board) {   
     return res.status(404).json({ message: "Board is not found!" });
    }
    const column = await Column.find({ board: board._id }).sort({
      position: 1,
    });
    const task = await Task.find({ board: board._id });

    const columnwithtask = column.map((col) => ({
      _id: col._id,
      title: col.title,
      tasks: task.filter((t) => String(t.column) === String(col._id)),
    }));
    return res.json({
      board: { _id: board._id, title: board.title },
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
    const board = await Board.findOne({_id:BoardId,owner:req.user._id});
    if(!board){
        return res.status(401).json({message:"board is not found"});
    }
    const col = await Column.findOne({_id:column,board:board._id});
    if(!col){
        return res.status(401).json({message:"column is not found"});
    }
    const count  = await Task.countDocuments({column:col._id});
    const task = await Task.create({
        board:board._id,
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
  const board = await Board.findOne({_id:boardid,owner:req.user._id});
  if(!board){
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
    const newboard = await Board.create({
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
async function movetask(req,res) {
  const boardid = req.params.id;
  const taskId = req.params.taskId;
  const columnid = req.body.column;
  if(!mongoose.isValidObjectId(boardid)){
    return res.status(400).json({message:"board are wrong"})
  }
  const board = await Board.findOne({_id:boardid,owner:req.user._id});
  if(!board){
    return res.status(400).json({message:"board are not found"})
  }
  const column = await Column.findOne({_id:columnid,board:board._id})
  if(!column){
    return res.status(400).json({message:"column are not match to board"})
  }
  const counttask = await Task.countDocuments({column:column._id})
  const task = await Task.findOneAndUpdate(
    {_id:taskId,board:board._id},
    {column:column._id,position:counttask},
    {returnDocument:"after"}
  )
  if(!task){
    return res.status(400).json({message:"task not found"});
  }
  return res.json(task);
}
module.exports = {
    BoardFinding,
    BoardFindingbyid,
    Createtask,
    CreateBoard,
    Deletetask,
    movetask,
};
