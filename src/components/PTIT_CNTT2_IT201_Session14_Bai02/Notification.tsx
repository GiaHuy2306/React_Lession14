import { Component } from "react";

interface noticeProps {
    text: string
}

export default class Notification extends Component <0, noticeProps>{
    constructor (props: 0){
        super(props);
        this.state = {
            text: "Component đã được mount",
        };
    }

    componentDidMount(): void {
        console.log(this.state.text);
    }
    render() {
        return (
            <div>Hello {this.state.text}</div>
        )
    }
}