import { type SubmitEvent} from "react";
import {Button, Stack, TextField} from "@mui/material";
import {type ChangeEvent, useState} from "react";
import type {Product} from "../../types.ts";

interface Props {
    onSubmit: (product: Product) => void;
}


const FormProduct = ({ onSubmit }: Props) => {

    const [form, setForm] = useState<Product>({
        title: "",
        description: "",
        posterUrl: "",
        price: 0,
    });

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
                    Add
                </Button>
            </Stack>
        </form>

    );
};

export default FormProduct;