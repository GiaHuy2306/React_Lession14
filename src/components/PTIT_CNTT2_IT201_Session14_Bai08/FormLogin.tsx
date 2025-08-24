import React, { Component} from "react";
import "./FormLogin.css"

interface Student {
    email: string;
    password: string;
}

interface State {
    email: string;
    password: string;
    message: string;
}

export default class Login extends Component <{}, State> {

    constructor (props: {}) {
        super (props);
        this.state = {
            email: "",
            password: "",
            message: "",
        };
    }

    handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value} = e.target;
        this.setState ({
            ...this.state,
            [name]: value,
        } as unknown as State)
    };

    handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        const { email, password} = this.state;

        if (!email  || !password) {
            this.setState ({
                message: "Email, mật khẩu không được để trống",
            });
            return;
        }

        const accounts: Student[] = JSON.parse(localStorage.getItem("accounts") || "[]");

        const found = accounts.find(
            (acc) => acc.email === email && acc.password === password
        );

        if (found) {
            this.setState ({message: "Đăng nhập thành công  "})
        }else {
            this.setState ({message: "Đăng nhập thất bại"})
        }
    }

    render() {
        return (
            <div className="container">
                <form onSubmit={this.handleSubmit} className="form-layout">
                    <h3 style={{textAlign: "center"}}>Đăng nhập tài khoản</h3>

                    <div>
                    <label>Email:</label><br />
                    <input 
                    type="email"
                    name = "email"
                    value={this.state.email}
                    onChange={this.handleChange}
                    /> <br />
                    </div>

                    <div>
                    <label>Mật khẩu:</label><br />
                    <input 
                    type="password"
                    name = "password"
                    value={this.state.password}
                    onChange={this.handleChange}
                    /> <br />
                    </div>

                    <button type="submit">Đăng ký</button>

                    {this.state.message && <p className="notice">{this.state.message}</p>}
                </form>

            </div>
        )
    }
}