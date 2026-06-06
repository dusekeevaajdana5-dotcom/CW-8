import FormProduct from "../../Components/FormProduct/FormProduct.tsx";
import {Typography} from "@mui/material";
import type {Product} from "../../types.ts";
import axiosApi from "../../axiosApi.ts";
import { useNavigate } from "react-router-dom";

const AddNewProduct = () => {

    const navigate = useNavigate();

    const addNewProduct = async (product: Product) => {
        void await axiosApi.post("/products.json", product);
        navigate("/");
    };


    return (
        <div>
            <Typography variant={"h4"} sx={{mb: 3}}>Add New Product</Typography>
            <FormProduct onSubmit={addNewProduct}/>
        </div>
    );
};

export default AddNewProduct;