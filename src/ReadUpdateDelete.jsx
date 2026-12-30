import axios from "axios"
import {ToastContainer,toast} from "react-toastify"
import DeleteIcon from "./assets/trash.png"
import EditIcon from "./assets/edit.png"
import TickIcon from "./assets/tick.png"
import CrossIcon from "./assets/cross.png"
import {useState} from "react"

function ReadUpdateDelete(props){
    const tasks = Array.isArray(props.info) ? props.info : [];
    const [pendingAction,setPendingAction] = useState(null);

    const del = async (_id)=>{
        if(window.confirm("r u sure?")){
            let url = import.meta.env.VITE_DELETE;
            let d = {data:{_id}}
            setPendingAction(`${_id}:delete`);
            try {
                await axios.delete(url,d);
                toast.success("Record Deleted");
                await props.onDelete();
            } catch (err) {
                toast.error("issue"+err);
            } finally {
                setPendingAction(null);
            }
        }
    }

    const upd = async (_id)=>{
        if(window.confirm("r u sure?")){
            let url = import.meta.env.VITE_UPDATE;
            let d = {_id}
            setPendingAction(`${_id}:update`);
            try {
                await axios.put(url,d);
                toast.success("Record Updated");
                await props.onUpdate();
            } catch (err) {
                toast.error("issue"+err);
            } finally {
                setPendingAction(null);
            }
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
                            props.isLoading ? (
                                <tr><td colSpan="5">Loading movies...</td></tr>
                            ) : tasks.length === 0 ? (
                                <tr><td colSpan="5">No movies found.</td></tr>
                            ) : tasks.map((e)=>(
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
                                    <td>
                                        {pendingAction === `${e._id}:delete` ? "Deleting..." : (
                                            <button type="button" className="icon-button" disabled={pendingAction !== null} aria-label={`Delete ${e.movie}`} onClick={()=>del(e._id)}>
                                                <img src={DeleteIcon} alt="" className="delete"/>
                                            </button>
                                        )}
                                    </td>
                                    <td>
                                        {pendingAction === `${e._id}:update` ? "Updating..." : (
                                            <button type="button" className="icon-button" disabled={pendingAction !== null} aria-label={`Toggle watched status for ${e.movie}`} onClick={()=>upd(e._id)}>
                                                <img src={EditIcon} alt="" className="edit"/>
                                            </button>
                                        )}
                                    </td>
                                </tr>
                            ))
                        }
                    </tbody>
                </table>
            </div>
        </>
    )
}export default ReadUpdateDelete;