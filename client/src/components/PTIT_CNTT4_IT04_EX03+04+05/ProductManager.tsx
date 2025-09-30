import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import type { RootState, AppDispatch } from "../../stores/store";
import { addProduct, deleteProduct } from "../../slices/productSlice";
import type { Product } from "../../slices/productSlice";

export default function ProductManager() {
    const products = useSelector((state: RootState) => state.product.products);
    const dispatch = useDispatch<AppDispatch>();

    const [name, setName] = useState("");
    const [price, setPrice] = useState<number>(0);
    const [description, setDescription] = useState("");
    const [image, setImage] = useState<File | null>(null);
    const [imageUrl, setImageUrl] = useState("");
    const [isNew, setIsNew] = useState(false);

    const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (!e.target.files) return;
        const file = e.target.files[0];
        setImage(file);
        setImageUrl(URL.createObjectURL(file));
    };

    const handleAddProduct = () => {
        if (!name || !price || !imageUrl) {
            alert("Vui lòng nhập đủ thông tin và upload ảnh");
            return;
        }

        const newProduct: Product = {
            id: Date.now(),
            name,
            price,
            description,
            imageUrl,
            isNew,
        };

        dispatch(addProduct(newProduct));

        // reset form
        setName("");
        setPrice(0);
        setDescription("");
        setImage(null);
        setImageUrl("");
        setIsNew(false);
    };

    const handleDelete = (id: number) => {
        dispatch(deleteProduct(id));
    };

    return (
        <div style={{ maxWidth: "600px", margin: "0 auto" }}>
            <h2>Quản lý sản phẩm</h2>
            <div style={{ marginBottom: "20px", border: "1px solid #eee", padding: "20px", borderRadius: "8px" }}>
                <div>
                    <label>Tên sản phẩm *</label>
                    <input type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="Nhập tên sản phẩm" />
                </div>
                <div>
                    <label>Giá *</label>
                    <input type="number" value={price} onChange={(e) => setPrice(Number(e.target.value))} placeholder="Nhập giá sản phẩm" />
                </div>
                <div>
                    <label>Mô tả</label>
                    <textarea value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Nhập mô tả sản phẩm" />
                </div>
                <div>
                    <label>Ảnh sản phẩm *</label>
                    <input type="file" onChange={handleImageChange} />
                </div>
                <div>
                    <label>
                        <input type="checkbox" checked={isNew} onChange={(e) => setIsNew(e.target.checked)} />
                        Đánh dấu là sản phẩm mới
                    </label>
                </div>
                {imageUrl && <img src={imageUrl} alt="preview" width={100} />}
                <button onClick={handleAddProduct}>Thêm sản phẩm</button>
            </div>

            <div style={{ display: "flex", gap: "20px", flexWrap: "wrap" }}>
                {products.map((p) => (
                    <div
                        key={p.id}
                        style={{
                            border: "1px solid #eee",
                            borderRadius: "8px",
                            width: "180px",
                            padding: "10px",
                            position: "relative",
                        }}
                    >
                        {p.isNew && (
                            <span
                                style={{
                                    position: "absolute",
                                    top: 0,
                                    left: 0,
                                    background: "red",
                                    color: "white",
                                    padding: "2px 6px",
                                    borderRadius: "0 0 8px 0",
                                    fontSize: "12px",
                                }}
                            >
                                New
                            </span>
                        )}
                        <img src={p.imageUrl} alt={p.name} width="100%" style={{ borderRadius: "8px" }} />
                        <h4>{p.name} - {p.price} đ</h4>
                        <p>{p.description}</p>
                        <button onClick={() => handleDelete(p.id)} style={{ color: "red" }}>Xóa</button>
                    </div>
                ))}
            </div>
        </div>
    );
}
