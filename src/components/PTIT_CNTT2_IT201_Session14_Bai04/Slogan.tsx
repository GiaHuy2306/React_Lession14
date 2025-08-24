import { Component } from "react";

interface TitileProps {
    slogan: string;
}

export default class Slogan extends Component <0, TitileProps> {
    constructor (props: 0) {
        super(props);
        this.state = {
            slogan: "Học code để đi làm"
        };
    }

    shouldComponentUpdate() {
        return false;
    }

    handleClick = () => {
        this.setState ({
            slogan: "Học code sẽ thành công"
        })
        console.log("Học code sẽ thành công");
        
    }

    render () {
        return (
            <div>
                <h3>Slogan: {this.state.slogan}</h3>
                <button onClick={this.handleClick}>Change State</button>
            </div>
        )
    }
}