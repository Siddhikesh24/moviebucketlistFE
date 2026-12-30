import Create from "./Create";
import ReadUpdateDelete from "./ReadUpdateDelete";
import axios from "axios"
import {toast} from "react-toastify"
import { useState,useEffect } from "react"; 
function Home(){
    const [info,setInfo] = useState([]);

    const show = ()=>{
        let url = import.meta.env.VITE_VIEW
        axios.get(url)
        .then(res=>{
            setInfo(Array.isArray(res.data) ? res.data : []);
        }).catch(err=>{
            setInfo([]);
            toast.error("issue"+err);
        });
    }
    useEffect(() => {
        show();
    },[])

    return(
        <>
            <h1>Home</h1>
            <Create onAdd={show}/>
            <ReadUpdateDelete info={info} onDelete={show} onUpdate={show}/>
        </>
    )
}export default Home;