import React, { Component } from "react";

class PasIncrement extends Component {
  render() {
    return (
      <div className="pas-container">
        <h4>Pas d’incrémentation</h4>
        <button onClick={() => this.props.incrementPar(1)}>1</button>
        <button onClick={() => this.props.incrementPar(2)}>2</button>
        <button onClick={() => this.props.incrementPar(3)}>3</button>
        <button onClick={() => this.props.incrementPar(4)}>4</button>
      </div>
    );
  }
}

export default PasIncrement;
