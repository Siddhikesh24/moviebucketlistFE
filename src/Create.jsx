import {useState} from "react";
import axios from "axios";
import {ToastContainer,toast} from "react-toastify";
function Create(props){
    const [formData, setFormData] = useState({
        movie:"",
        year:"",
        isSubmitting: false
    })

    const handleChange = (event) => {
        const { name, value} = event.target;

        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const create = async (event)=>{
        event.preventDefault();
        let movie = formData.movie;
        let year = formData.year
        let data = {movie,year};
        let url = import.meta.env.VITE_SAVE;
        setFormData(prev => ({
            ...prev,
            isSubmitting:true
        }));

        try {
            await axios.post(url,data);
            setFormData(prev => ({
                ...prev,
                movie: "",
                year: ""
            }));
            toast.success("Record Created");
            await props.onAdd();
        } catch (err) {
            toast.error("issue"+err);
        } finally {
            setFormData(prev => ({
                ...prev,
                isSubmitting:false
            }));
        }
    }

    return(
        <>
        <div className="container">
            <h1>Create Movie List</h1>
            <ToastContainer/>
            <form onSubmit={create}>
                <div className="form-control">
                    <label htmlFor="">Movie Name</label>
                    <input type="text" name="movie" id="movie" placeholder="Enter Movie"
                    onChange={handleChange} value={formData.movie} disabled={formData.isSubmitting}/>
                </div>
                <div className="form-control">
                    <label htmlFor="">Realese Year</label>
                    <input type="text" name="year" id="year" placeholder="Enter Year"
                    onChange={handleChange} value={formData.year} disabled={formData.isSubmitting}/>
                </div>
                <button type="submit" disabled={formData.isSubmitting}>{formData.isSubmitting ? "Creating List..." : "Create List"}</button>
            </form>
        </div>
            
        </>
    )
}export default Create;