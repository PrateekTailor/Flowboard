const BASE_URL = "http://localhost:8002/api";

export async function request(path, options = {}) {
  const token = localStorage.getItem("token",login.token);

  const res = await fetch(BASE_URL + path, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(token ? { authorization: `Bearer ${token}` } : {}),
      ...options.headers,
    },
  });
  const datas = await res.json().catch(()=>({}));

  if(!res.ok){
    const error =  new Error(datas.message||"kuch galat hua hai api client me");
    error.status = res.status;
    throw error;
  }
  return datas;
}

export async function login(email,password) {
    const datas =  await request("/auth/login",{
        method:"POST",
        body:JSON.stringify({Email:email,password:password}),
    })
    localStorage.setItem("token",datas.token);
    localStorage.setItem("user",JSON.stringify(datas.user));
    return datas;
}

export async function signup(name,email,password) {
    await request("/auth/signup",{
        method:"POST",
        body:JSON.stringify({Name:name,Email:email,password:password})
    })
    return login(email,password);
}

export async function deletetaskapi(boardId,taskId) {
  return request(`/boards/${boardId}/tasks/${taskId}`,{
    method:"DELETE",
  });
}

export async function getboard(boardId) {
  return request(`/boards/${boardId}`);
}

export async function addtaskapi(boardId,data) {
  return request(`/boards/${boardId}/tasks`,{
    method:"POST",
    body:JSON.stringify(data),
  })
}

export async function movetask(boardId,columnId,taskId) {
  return request(`/boards/${boardId}/tasks/${taskId}/move`,{
    method:"PATCH",
    body:JSON.stringify({column:columnId})
  })
}