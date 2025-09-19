import React, {useState} from "react";

const EditTodo = ({todo}) => {

    const [description, setDescription] = useState(todo.description);


    //edit description function
    const updateDescription = async (e) => {
        e.preventDefault();
        try {
            const body = {description}
            const response = await fetch(`http://localhost:5000/todos/${todo.todo_id}`,{
                method: "PUT",
                headers: {"Content-Type": "application/json"},
                body: JSON.stringify(body)
            })

            window.location.reload();
        }
        catch(e) {
            console.log(e.message);
        }
    }

    return (
        <>

            <button type="button" className="btn btn-primary" data-toggle="modal" data-target={`#id${todo.todo_id}`}>
                Edit
            </button>


            {/*id = id+idNumber*/}
            <div className="modal fade" id={`id${todo.todo_id}`} tabIndex="-1" role="dialog" aria-labelledby="exampleModalLabel"
                 aria-hidden="true">
                <div className="modal-dialog" role="document">
                    <div className="modal-content">
                        <div className="modal-header">
                            <h5 className="modal-title" id="exampleModalLabel">Edit Todo</h5>
                            <button type="button" className="close" data-dismiss="modal" aria-label="Close"  onClick={() => {
                                        setDescription(todo.description);
                            }}>
                                <span aria-hidden="true">&times;</span>
                            </button>
                        </div>
                        <div className="modal-body">
                            <input type="text" className="form-control" value={description} onChange={event => {
                                setDescription(event.target.value);
                            }}/>
                        </div>
                        <div className="modal-footer">
                            <button type="button" className="btn btn-primary" onClick={event => {
                                updateDescription(event);
                            }}>Save changes</button>
                            <button type="button" className="btn btn-danger" data-dismiss="modal"  onClick={() => {
                                        setDescription(todo.description);
                            }}>Close</button>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default EditTodo;