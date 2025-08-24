import { Component } from "react";

interface TitileProps {
    text: string;
}

export default class UpdateValue extends Component <0, TitileProps> {
    constructor (props: 0) {
        super(props);
        this.state = {
            text: "Company: Rikkei Academy"
        };
    }

    handleClick = () => {
        this.setState ({
            text: "Company: RikkeiSoft"
        })
        
    }

    render () {
        return (
            <div>
                <h3>{this.state.text}</h3>
                <button onClick={this.handleClick}>Change State</button>
            </div>
        )
    }
}