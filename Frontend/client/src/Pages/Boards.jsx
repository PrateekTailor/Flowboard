import { useEffect, useRef, useState } from "react";
import userimg from "../Images/images.jpg";
import { FaSignOutAlt, FaXbox, FaXing } from "react-icons/fa";
import { FaXmark } from "react-icons/fa6";
import { Navigate, NavLink, useParams } from "react-router-dom";
import { LuArrowRight } from "react-icons/lu";
import { request } from "../Api/client";
const Board = () => {
  const currentuser = JSON.parse(localStorage.getItem("user")||"{}");
  const [display, setdisplay] = useState(false);
  const [board, setboard] = useState(false);
  const [title, settitle] = useState();
  const [newBoards, setnewBoards] = useState([]);
  const dropdwonref = useRef(null);
  useEffect(()=>{
    async function fetchboards() {
      try{
        const boards = await request("/boards");
        setnewBoards(boards);
      }catch(error){
        console.log(error);
      }
    }
    fetchboards();
  },[])
  const toggale = () => {
    setdisplay(!display);
  };
  useEffect(() => {
    const handleclickoutside = (event) => {
      if (dropdwonref.current && !dropdwonref.current.contains(event.target)) {
        setdisplay(false);
      }
    };
    document.addEventListener("mousedown", handleclickoutside);
    return () => {
      document.removeEventListener("mousedown", handleclickoutside);
    };
  }, []);
  const handletitle = async() => {
    if(!title || !title.trim()) return;
  try {
    const created = await request("/newboard",{
      method:"POST",
      body:JSON.stringify({title}),
    })
    setnewBoards([...newBoards, created]);
    settitle();
    setboard(false);
  } catch (error) {
    console.log("error found",error.message);
  }
};
  const {id} = useParams();
  
  return (
    <>
      <div ref={dropdwonref}>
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
                      localStorage.removeItem("user");
                       
                    }}>
                      Sign out
                    </NavLink>
                  </div>
                </div>
              ) : null}
            </button>
          </div>
          <hr className="bg-gray-300 text-2xl opacity-20 ml-5 mr-5" />
        </header>

        {/* add Board button  */}
        <div className="flex justify-between m-15 mt-8">
          <p className="text-2xl font-semibold">Your boards</p>
          <button
            onClick={() => setboard(true)}
            className="text-xl border-2 bg-blue-600 rounded-lg text-white/90 p-1 cursor-pointer flex gap-1 pl-2 pr-3"
          >
            <p className="text-3xl -mt-1.5">+</p> New board
          </button>
        </div>

        {/* Board tab  */}
        <div className="bg-[#ebe6e742] h-150 w-355 m-15 -mt-10 rounded-xl flex flex-col">
          {/* add board btn form  */}
          {board ? (
            <div className=" fixed h-70 w-120 bg-white ml-120 mt-15 rounded-xl">
              <FaXmark
                onClick={() => setboard(false)}
                className="ml-110 mt-5 text-2xl opacity-70 cursor-pointer"
              ></FaXmark>
              <p className="m-10 text-2xl mt-0  mb-0 font-medium">Add board</p>
              <div className="flex flex-col">
                <label htmlFor="title" className="m-10 mb-0 mt-5 text-lg">
                  Title
                </label>
                <input
                  type="text"
                  id="title"
                  name="title"
                  className="border-1 rounded-lg m-10 mt-0 p-1 text-lg"
                  placeholder=" Your title"
                  onChange={(e) => settitle(e.target.value)}
                />

                <button
                  onClick={handletitle}
                  className="bg-blue-600 m-10 mt-0 p-2 hover:bg-white border-1 hover:border-black/50 hover:text-black cursor-pointer text-amber-50 rounded-lg"
                >
                  Add board
                </button>
              </div>
            </div>
          ) : null}


          {/* new board Board render  */}
          {newBoards &&
            newBoards.map((board) => (
              <NavLink key={board._id} to={`/boards/${board._id}`}>
                <div className="h-15 w-340 bg-white m-5 rounded-xl border-1 border-black/10 flex justify-between">
                  <p className="text-black text-xl font-medium p-5 pt-3.5">
                    {board.title}
                  </p>
                  <LuArrowRight className="m-5 text-2xl"></LuArrowRight>
                </div>
              </NavLink>
            ))}
          
        </div>
      </div>
    </>
  );
};
export default Board;
