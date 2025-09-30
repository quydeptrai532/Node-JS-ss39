import { useState } from "react";
import axios from "axios"
export default function UploadImage() {
    const [image, setImage] = useState<File | null>(null)
    const [url, setUrl] = useState("")
    const handleChange = (e: any) => {
        console.log(e.target.files[0]);
        setImage(e.target.files[0])
    }
    const save = async () => {
        const formData = new FormData();
        if (!image) return;
        formData.append('file', image);
        formData.append('upload_preset', import.meta.env.VITE_PROJECT_NAME)
        formData.append('cloud_name', import.meta.env.VITE_CLOUD_NAME);
        try {
            const response = await axios.post(`https://api.cloudinary.com/v1_1/${import.meta.env.VITE_CLOUD_NAME}/image/upload`, formData)
            console.log(response);
            setUrl(response.data.url)
        } catch (error) {
            console.log(error);

        }
        // https://api.cloudinary.com/v1_1/your_cloud_name/image/upload'
    }
    return (
        <div>UploadImage
            <input type="file" onChange={handleChange} />
            <button onClick={save}>save</button>
            <img src={url} alt="" />
        </div>
    )
}
