import { request } from "../Api/client";
import { NavLink, useParams } from "react-router-dom";
import userimg from "../Images/images.jpg";
import { useEffect,useState } from "react";
import { LuArrowLeft } from "react-icons/lu";
import { FaXmark } from "react-icons/fa6";
import { FaSignOutAlt } from "react-icons/fa";
import { useBoard } from "../Hooks/useBoard";

const Boardview = () => {
  const { id } = useParams();
  const {board,loading,error,deletetaskaction,addtaskaction,movetaskaction} = useBoard(id)
  const currentuser = JSON.parse(localStorage.getItem("user")||"{}");
  const [display, setdisplay] = useState(false);
  const [boarddata,setboarddata]=useState(null);
  const [activecolId,setactivecolId]=useState(null);
  const [companyname, setcompanyname] = useState("");
  const [role, setrole] = useState("");
  const [tags, settags] = useState("DSA");
  const [duedate, setduedate] = useState("");
  
  
  const toggale = () => {
    setdisplay(!display);
  };

  const handledeletetask=async(taskId)=>{
    try {
      await deletetaskaction(taskId);
    } catch (error) {
      console.log("error:",error.message);
    }
  }

  const handleaddtask = async () =>{
    if(!companyname.trim() || !role.trim() || !activecolId)return;
    try {
       await addtaskaction(activecolId,{
        company:companyname.trim(),
        title:role.trim(),
        tags:tags?[tags]:[],
        duedate:duedate || undefined,
       })
    setcompanyname("");
    setrole("");
    settags("DSA");
    setduedate("")
    setactivecolId(null);
    } catch (error) {
      console.log("error found",error.message);
    } 
  }

  if(!board){
    return <p className="m-10 text-2xl font-medium">Loading board...</p>;
  }
  return (
    <>
      <div>
        <header>
          <div className="flex justify-between pr-20">
            <div className="m-5">
              <span className="text-2xl font-semibold ml-10">FlowBoard</span>
              
            </div>
            <button onClick={toggale} className="cursor-pointer">
              <div className="h-10 w-10 bg-gray-200 rounded-4xl m-50 mr-0 mb-0 mt-5">
                <img src={userimg} alt="" />
              </div>
              {display ? (
                <div className="h-60 w-50 bg-white fixed z-10 rounded-xl border-1 border-black/20 flex justify-center flex-col">
                  <div className="h-15 w-15 bg-gray-200 rounded-4xl ml-18 ">
                    <img src={userimg} alt="" />
                  </div>
                  <div className="mb-5 mt-2 ml-2 flex flex-col ">

                    <span className="">{currentuser.Name || "Your name"}</span>
                    <span className="text-xs opacity-60">{currentuser.Email || "Your@example.com"}</span>
                  </div>
                  <hr className="bg-gray-300 text-2xl opacity-20 ml-5 mr-5 " />
                  <div className="flex ">
                    <FaSignOutAlt className="ml-5 mt-5 text-xl"></FaSignOutAlt>
                    <NavLink className="mt-4 ml-3" to="/signin" onClick={()=>{
                      localStorage.removeItem("token");
                      localStorage.removeItem("user")
                    }}>
                      Sign out
                    </NavLink>
                  </div>
                </div>
              ) : null}
            </button>
          </div>
          <hr className="bg-gray-300 text-2xl opacity-20 ml-5 mr-5 mb-10" />
        </header>

        <main>
          {/* Back to board  */}
          <div>
            <NavLink
              className="h-10 w-55 bg-blue-600 p-1 m-10  pl-4 pr-2 -pt-3 text-2xl rounded-lg text-amber-50 flex"
              to="/boards"
            >
              <LuArrowLeft className="mt-1 -ml-1 mr-1"></LuArrowLeft> Back to
              boards
            </NavLink>
          </div>
              
              
          {/* Kanban tab  */}
          <div className="flex w-full mt-6 overflow-x-auto">
            {
              board.columns.map((col)=>(
                <div onDragOver={(e)=>e.preventDefault()} onDrop={ async (e)=>{
                  const taskId = e.dataTransfer.getData("taskId");
                  try {
                    await movetaskaction(taskId,col._id);
                  } catch (error) {
                    console.log("error:",error.message);
                    
                  }
                }} key={col._id} className="bg-gray-100 min-h-screen w-72 m-3 rounded-lg shrink-0 pb-10">
                  <div className="flex justify-between m-5 text-md font-medium">
                    <p>{col.title}</p>
                    <p>{col.tasks.length}</p>
                  </div>
                  {
                    col.tasks.map((task)=>(
                      <div draggable onDragStart={(e)=>e.dataTransfer.setData("taskId",task._id)} key={task._id} className="w-62 ml-4 bg-white rounded-lg mt-5 overflow-hidden shadow-xs">
                        <p className="p-5 text-2xl ">{task.company}</p>
                         <p className="p-5 pt-0 -mt-4 text-md opcaity-50">{task.role}</p>
                         <p className="p-5 pt-0 -mt-4 pb-0">{task.tags?.join(", ")}</p>
                         <p className="mt-1 mr-4 text-right opacity-50 mb-2 text-sm">{task.duedate ? new Date(task.duedate).toLocaleDateString():""}</p>

                      <button onClick={()=>handledeletetask(task._id)} className="bg-gray-200 hover:bg-red-100 w-full py-1 cursor-pointer">
                    Delete
                  </button>
                      </div>
                    ))
                  }
                  <button onClick={()=>setactivecolId(col._id)} className="bg-gray-200 hover:bg-gray-300 w-62 ml-4 mt-4 pt-1 pb-1 rounded-md cursor-pointer ">
                    Add task
                  </button>
                </div>
              ))
            }
          </div>

          {/* add task popup  */}
          {
            activecolId ? (
              <div className="h-115 w-140 bg-white shadow-2xl border-1 border-black/10 fixed top-24 left-1/3 z-20 rounded-lg">
                <div className="flex flex-col m-5 pt-2">
                  <div className="flex justify-between">
                    <p className="text-2xl font-medium">Add task</p>
                      <button onClick={()=>setactivecolId(null)} >
                  <FaXmark className="text-2xl -mt-2 cursor-pointer" />
                </button>
                  </div>
                  <label className="text-md mb-1 mt-2">Company name</label>
                  <input type="text" value={companyname} placeholder="Your company name"  className="border-1 rounded-md p-1" onChange={(e)=>setcompanyname(e.target.value)}/>

                  <label className="text-md mb-1 mt-2">Role</label>
                  <input type="text" value={role} placeholder="Your company name"  className="border-1 rounded-md p-1" onChange={(e)=>setrole(e.target.value)}/>

                  <p className="mt-3">Tags</p>
                  <select name="tags" value={tags} className="border-1 rounded-md mt-1 p-1" onChange={(e)=>settags(e.target.value)}>
                    <option value="Full stack developer">Full stack developer</option>
                    <option value="Full stack developer">Backend developer</option>
                    <option value="Full stack developer">Frontend developer</option>
                    <option value="Full stack developer">Cloud developer</option>
                    <option value="Full stack developer">DSA</option>
                  </select>

                  <p className="mt-2 mb-1">Duedate</p>
                  <input type="date" value={duedate} className="border-1 rounded-md p-1" onChange={(e)=>setduedate(e.target.value)} />

                  <button onClick={handleaddtask} className="cursor-pointer mt-5 bg-blue-600 text-white p-1.5 rounded-md hover:bg-white border-2 border-black/10 hover:text-black">Add task</button>
                </div>
              </div>
            )
          :null}
        </main>
      </div>
    </>
  );
};
export default Boardview;
