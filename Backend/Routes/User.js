const express = require("express");
const { Userginup, Userlogin,Homepage } = require("../Controller/User");
const { ristricttologinuser } = require("../middleware/auth");
const {BoardFinding, BoardFindingbyid, Createtask, CreateBoard, Deletetask, movetask} = require("../Controller/Board");
const router = express.Router();
router.get("/",Homepage);
router.get("/boards",ristricttologinuser,BoardFinding);
router.get("/boards/:id",ristricttologinuser,BoardFindingbyid);
router.post("/boards/:id/tasks",ristricttologinuser,Createtask);
router.post("/newboard",ristricttologinuser,CreateBoard);
router.delete("/boards/:id/tasks/:taskId",ristricttologinuser,Deletetask);
router.post("/auth/signup",Userginup);
router.post("/auth/login",Userlogin);
router.patch("/boards/:id/tasks/:taskId/move",ristricttologinuser,movetask)

module.exports = router; 
