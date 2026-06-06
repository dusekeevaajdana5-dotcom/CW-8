import {type SubmitEvent} from "react";
import {
    Button,
    FormControl,
    InputLabel,
    MenuItem,
    Select,
    type SelectChangeEvent,
    Stack,
    TextField
} from "@mui/material";
import {type ChangeEvent, useState} from "react";
import type {Product, ProductType} from "../../types.ts";

interface Props {
    onSubmit: (product: Product) => void;
    existingProduct?: Product;
    isEdit?: boolean;
}

const PRODUCT_TYPES: ProductType[] = ['All', 'Fruits', 'Vegetables', 'Dairy Products', 'Meat', 'Bakery'];


const FormProduct = ({ onSubmit, existingProduct, isEdit=false}: Props) => {

    const [form, setForm] = useState<Product>( existingProduct ? existingProduct :{
        title: "",
        description: "",
        posterUrl: "",
        price: 0,
        type: "All",
    });


    const handleSelectChange = (e: SelectChangeEvent<ProductType>) => {
        setForm(prev => ({
            ...prev,
            type: e.target.value as ProductType
        }));
    };

    const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setForm(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e: SubmitEvent<HTMLFormElement>) => {
        e.preventDefault();
        onSubmit(form);
    };

    return (
        <form onSubmit={handleSubmit}>
            <Stack spacing={2} sx={{width:"50%", margin: "0 auto"}}>
                <FormControl fullWidth variant="outlined">
                    <InputLabel id="product-type-label">Category</InputLabel>
                    <Select
                        labelId="product-type-label"
                        id="product-type-select"
                        name="type"
                        value={form.type}
                        label="Category"
                        onChange={handleSelectChange}
                    >
                        {PRODUCT_TYPES.map((Option) => (
                            <MenuItem key={Option} value={Option}>
                                {Option}
                            </MenuItem>
                        ))}
                    </Select>
                </FormControl>

                <TextField
                    id="title"
                    label="Title"
                    variant="outlined"
                    name="title"
                    onChange={handleChange}
                    value={form.title}
                />
                <TextField
                    multiline
                    id="description"
                    label="Description"
                    variant="outlined"
                    name="description"
                    rows={3}
                    onChange={handleChange}
                    value={form.description}
                />
                <TextField
                    id="posterUrl"
                    label="Poster Url"
                    variant="outlined"
                    name="posterUrl"
                    onChange={handleChange}
                    value={form.posterUrl}
                />
                <TextField
                    id="price"
                    label="Price"
                    variant="outlined"
                    name="price"
                    onChange={handleChange}
                    value={form.price}
                />
                <Button
                    variant="contained"
                    color="primary"
                    sx={{alignSelf: "center"}}
                    type="submit"
                >
                    {isEdit ? "Edit" : "Add" }
                </Button>
            </Stack>
        </form>

    );
};

export default FormProduct;