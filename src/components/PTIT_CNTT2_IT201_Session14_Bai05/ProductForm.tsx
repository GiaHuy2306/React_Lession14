import { Component, type ChangeEvent, type FormEvent } from "react";
import "./ProductForm.css"

interface ProductProps {
    id: string;
    productName: string;
    price: number;
    quantity: number;
}

interface ProductStates {
    product: ProductProps;
}

export default class ProductForm extends Component <object, ProductStates> {
    constructor (props: object) {
        super(props);
        this.state = {
            product: {
                id: "",
                productName: "",
                price: 0,
                quantity: 0
            }
        };
    }

    handleSubmit = (e: FormEvent) => {
        e.preventDefault();
        console.log("Product: ", this.state.product);
        
    }

    handleChange = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value} = e.target;
        this.setState ({
            product: {
                ...this.state.product,
                [name]:
                name === "price" || name === "quantity" ? Number(value) : value,
            },
        });
    }

    render() {
        return (
            <div className="form-layout">
                <form onSubmit={this.handleSubmit} className="form-content">
                    <h2 style={{textAlign: "center"}}>Thêm sản phẩm mới</h2>
                    <label>Mã sản phẩm: </label> <br />
                    <input
                    name= "id"
                    value= {this.state.product.id}
                    onChange={this.handleChange}
                    type="text" /> <br /> <br />

                    <label>Tên sản phẩm:</label> <br />
                    <input
                    name="productName"
                    value={this.state.product.productName}
                    onChange={this.handleChange}
                    type="text" /> <br /> <br />

                    <label>Giá:</label><br />
                    <input 
                    name="price"
                    value={this.state.product.price}
                    onChange={this.handleChange}
                    type="text" /><br /> <br />

                    <label>Số lượng</label><br />
                    <input 
                    name="quantity"
                    value={this.state.product.quantity}
                    onChange={this.handleChange}
                    type="number" /><br /><br />
                    <button type="submit" style={{background: "#6fa9f0ff", color: "#ffffffff", width: "100%", padding: "8px", cursor: "pointer"}}>Đăng ký</button>
                </form>
            </div>
        )
    }
}