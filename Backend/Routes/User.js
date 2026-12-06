const express = require("express");
const { Userginup, Userlogin,Homepage } = require("../Controller/User");
const { ristricttologinuser } = require("../middleware/auth");
const {BoardFinding, BoardFindingbyid, Createtask, CreateBoard} = require("../Controller/Board");
const router = express.Router();
router.get("/",Homepage);
router.get("/boards",ristricttologinuser,BoardFinding);
router.get("/board/:id",ristricttologinuser,BoardFindingbyid);
router.post("/board/:id/tasks",ristricttologinuser,Createtask);
router.post("/newboard",ristricttologinuser,CreateBoard);
router.post("/auth/signup",Userginup);
router.post("/auth/login",Userlogin);

module.exports = router;