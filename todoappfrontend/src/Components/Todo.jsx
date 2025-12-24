// import React from 'react'

// const Todo = () => {




//   return (
//     <>
//       <div className="todo">
//         <div className="part1">
//             <form>
//                 <h1>Create Todo</h1>
//                 <input type="text" />
//                 <textarea name="" id=""></textarea>
//                 <button>Add</button>
//             </form>


//         </div>
//          <div className="part2">
//             <div className="todo-container">
//                 <div className="item">
//                     <h2>Go to home</h2>
//                     <p>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Molestias excepturi omnis amet quod! Nisi a recusandae dolore repudiandae atque est repellendus aliquid nulla. Unde magni sapiente harum, nesciunt sit consequuntur.</p>
//                     <div className="action">
//                         <button>Completed</button>
//                         <button>Deleted</button>
//                         </div>
                    

//                     </div>

//                 </div>
//                 </div>
//       </div>
//     </>
//   );
// };

// export default Todo;




import axios from "axios";
import React, { useEffect, useState } from "react";
import { ToastContainer } from "react-toastify";

const Todo = () => {
    const[todo,setTodo]=useState([]);

    const[title,setTitle]=useState("")
    const[discription,setDiscription]=useState("")

    const fetchTodo=async()=>{
        let res= await axios.get('http://localhost:3333/todo');
        setTodo(res.data)
    }

    useEffect(()=>{
        fetchTodo();
    },[])

    const handlesubmit=async(e)=>{
        e.preventDefault();
        const data={
            title,
            discription
        };

        let res=await axios.post("http://localhost:3333/todo",data);
             fetchTodo();
             setTitle('')
             setDiscription('')
};



    const handleDelete=async(id)=>{
        let res=await axios.delete(`http://localhost:3333/todo/${id}`);
        fetchTodo()

    }
    const handleUpdate=async(t)=>{
        const data={
            completed:!t.completed,
        }
        console.log(data);
        
         let res=await axios.put(`http://localhost:3333/todo/${t._id}`,data);
        fetchTodo()
    }


  return (
    <>
      <div className="todo">
        <div className="part1">
          <form onSubmit={handlesubmit}>
            <h1>CREATE TODO</h1>
            <input type="text" placeholder="Enter the title"  onChange={(e)=>setTitle(e.target.value)}value={title}/>
            <textarea placeholder="Discription" onChange={(e)=>setDiscription(e.target.value)}value={discription}></textarea>
              <button><i className="fa-solid fa-file"> ADD</i></button>
          </form>
        </div>
        <div className="part2">
          <div className="todo-container">
                {todo.map((t,i)=>(
                    <div className={`item ${t.completed?"finished":''}`} key={i}>

                            {t.completed? (
                            <>
                            <strike> <h2>{t.title}</h2></strike>
                            <strike><p>{t.discription}</p></strike>
                            </>):(<>

                                  <h2>{t.title}</h2>
                                  <p>{t.discription}</p>

                                </>)
                            }
            
                    <div className="action">
                        <button className="check" onClick={()=>handleUpdate(t)}>
                            {
                                t.completed?
                                <i className ="fa-solid fa-xmark"></i>:
                            <i className="fa-solid fa-circle-check"></i>}</button>
                        <button  className="trash" onClick={()=>handleDelete(t._id)}>
                            <i className="fa-solid fa-trash-arrow-up"></i></button>
                    
                     </div>
            </div>
    ))
}
             
        </div>
        </div>
      </div>
    </>
        )
    }

export default Todo;