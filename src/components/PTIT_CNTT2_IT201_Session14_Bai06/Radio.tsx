import { Component } from "react";
import "./Radio.css"

interface State {
    gender: string;
    selectGender:string;
}

export default class Radio extends Component <{}, State>{
    constructor (props: {}) {
        super(props);
        this.state = {
            gender: "",
            selectGender: ""
        };
    }

    handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        this.setState({gender: e.target.value});
    }

    handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        this.setState({ selectGender: this.state.gender});
    }

    render () {
        return (
            <div className="layout">
                <form onSubmit={this.handleSubmit}>
                    <label>Giới tính: {this.state.selectGender}</label> <br />
                    <label>
                        <input type="radio" 
                        name="gender" 
                        value="Nam" 
                        checked={this.state.gender === "Nam"}
                        onChange={this.handleChange}
                        />Nam
                    </label> <br />

                    <label>
                        <input type="radio" 
                        name="gender" 
                        value="Nữ" 
                        checked={this.state.gender === "Nữ"}
                        onChange={this.handleChange}
                        />Nữ
                    </label>                      
                    <br />
                    <label>
                        <input type="radio" 
                        name="gender" 
                        value="Khác" 
                        checked={this.state.gender === "Khác"}
                        onChange={this.handleChange}
                        />Khác <br />
                    </label>
                    <button type="submit">Submit</button>
                </form>
                <p></p>
            </div>
        )
    }
}