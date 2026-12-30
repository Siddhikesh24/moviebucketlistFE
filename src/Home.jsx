import Create from "./Create";
import ReadUpdateDelete from "./ReadUpdateDelete";
import axios from "axios"
import {toast} from "react-toastify"
import { useState,useEffect } from "react"; 
function Home(){
    const [info,setInfo] = useState([]);
    const [isLoading,setIsLoading] = useState(true);

    const show = async ()=>{
        let url = import.meta.env.VITE_VIEW
        setIsLoading(true);
        try {
            const res = await axios.get(url);
            setInfo(Array.isArray(res.data) ? res.data : []);
        } catch (err) {
            toast.error("issue"+err);
        } finally {
            setIsLoading(false);
        }
    }
    useEffect(() => {
        show();
    },[])

    return(
        <>
            <h1>Home</h1>
            <Create onAdd={show}/>
            <ReadUpdateDelete info={info} isLoading={isLoading} onDelete={show} onUpdate={show}/>
        </>
    )
}export default Home;