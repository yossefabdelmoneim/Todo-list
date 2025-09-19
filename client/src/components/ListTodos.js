import React, {useState, useEffect} from "react";
import EditTodo from "./EditTodo";

const ListTodos = ()=>{

    const [todos, setTodos] = useState([])

    //delete function
    const deleteTodo = async (id)=>{
        try {
            const deleteTodo = await fetch(`http://localhost:5000/todos/${id}`, {
                method: "DELETE"
            })
            setTodos(todos.filter(todo => todo.todo_id !== id))
        }
        catch(err){
            console.error(err.message);
        }
    }


    const getTodos = async ()=>{
        try {
            const response = await fetch("http://localhost:5000/todos")
            const data = await response.json(); //Parse it first

            setTodos(data);
        }
        catch(err){
            console.error(err.message);
        }
    }

    useEffect(()=>{
        getTodos();
    }, [])

    return (
        <>
            <table className="table table-stripped mt-5 text-center">
               <thead className="thead">
               <tr>
                    <td>Description</td>
                    <td>Edit</td>
                    <td>Delete</td>
               </tr>
               </thead>

                {todos.map((todo =>(
                    <tr key={todo.todo_id}>
                        <td>{todo.description}</td>
                        <td><EditTodo todo = {todo}/></td>
                        <td><button className="btn btn-danger"
                                    onClick={()=>{deleteTodo(todo.todo_id)}}>Delete</button></td>
                    </tr>
                )))}
            </table>
        </>
    )
}

export default ListTodos;