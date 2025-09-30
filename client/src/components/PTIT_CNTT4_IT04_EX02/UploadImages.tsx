import { useState } from "react";
import axios from "axios";

export default function UploadImages() {
    const [images, setImages] = useState<File[]>([]);
    const [urls, setUrls] = useState<string[]>([]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (!e.target.files) return;
        setImages(Array.from(e.target.files));
    }

    const save = async () => {
        if (images.length === 0) return;
        const uploadedUrls: string[] = [];

        for (const image of images) {
            const formData = new FormData();
            formData.append('file', image);
            formData.append('upload_preset', import.meta.env.VITE_PROJECT_NAME);
            formData.append('cloud_name', import.meta.env.VITE_CLOUD_NAME);

            try {
                const response = await axios.post(
                    `https://api.cloudinary.com/v1_1/${import.meta.env.VITE_CLOUD_NAME}/image/upload`,
                    formData
                );
                uploadedUrls.push(response.data.url);
            } catch (error) {
                console.error(error);
            }
        }

        setUrls(uploadedUrls);
    }

    return (
        <div>
            <h2>Upload Multiple Images</h2>
            <input type="file" multiple onChange={handleChange} />
            <button onClick={save}>Save All</button>
            <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
                {urls.map((url, index) => (
                    <img key={index} src={url} alt={`upload-${index}`} width={100} />
                ))}
            </div>
        </div>
    );
}
