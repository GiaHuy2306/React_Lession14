import { Component } from "react";

interface User {
    userName: string;
}

export default class Exercise01 extends Component <object, User> {
    constructor (props: object) {
        super(props);
        this.state = {
            userName: "Huy"
        }
    }
    render() {
        return (
            <div>Name: {this.state.userName}</div>
        )
    }
}