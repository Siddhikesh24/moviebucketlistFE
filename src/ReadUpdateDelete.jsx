import axios from "axios"
import {ToastContainer,toast} from "react-toastify"
import DeleteIcon from "./assets/trash.png"
import EditIcon from "./assets/edit.png"
import TickIcon from "./assets/tick.png"
import CrossIcon from "./assets/cross.png"

function ReadUpdateDelete(props){
    const tasks = Array.isArray(props.info) ? props.info : [];

    const del = (_id)=>{
        if(window.confirm("r u sure?")){
            let url = import.meta.env.VITE_DELETE;
            let d = {data:{_id}}
            axios.delete(url,d)
            .then(res=>{
            toast.success("Record Deleted");
            props.onDelete();
        }).catch(err=>{
            toast.error("issue"+err);
        });
        }
    }

    const upd = (_id)=>{
        if(window.confirm("r u sure?")){
            let url = import.meta.env.VITE_UPDATE;
            let d = {_id}
            axios.put(url,d)
            .then(res=>{
            toast.success("Record Updated");
            props.onUpdate();
        }).catch(err=>{
            toast.error("issue"+err);
        });
        }
    }

    return(
        <>
            <ToastContainer/>
            <div className="container">
                <h1>View Task</h1>
                <table>
                    <thead>
                        <tr>
                            <th>Movie</th>
                            <th>Realese Year</th>
                            <th>Watched</th>
                            <th>Delete</th>
                            <th>Update</th>
                        </tr>
                    </thead>
                    <tbody>
                        {
                            tasks.map((e)=>(
                                <>
                                <tr key={e._id}>
                                    <td>{e.movie}</td>
                                    <td>{e.year}</td>
                                    <td>
                                        <img
                                            src={e.watched ? TickIcon : CrossIcon}
                                            alt={e.watched ? "Watched" : "Not watched"}
                                            className="watched"
                                        />
                                    </td>
                                    <td> <img src= {DeleteIcon} alt="Delete" onClick={()=>{del(e._id)}} className="delete"/> </td>
                                    <td> <img src= {EditIcon} alt="Edit" onClick={()=>{upd(e._id)}} className="edit"/> </td>
                                </tr>
                                </>
                            ))
                        }
                    </tbody>
                </table>
            </div>
        </>
    )
}export default ReadUpdateDelete;