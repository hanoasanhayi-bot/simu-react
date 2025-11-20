import React, { Component } from "react";

class PasDecrement extends Component {
  render() {
    return (
      <div className="pas-container">
        <h4>Pas de décrémentation</h4>
        <button onClick={() => this.props.decrementPar(1)}>1</button>
        <button onClick={() => this.props.decrementPar(2)}>2</button>
        <button onClick={() => this.props.decrementPar(3)}>3</button>
        <button onClick={() => this.props.decrementPar(4)}>4</button>
      </div>
    );
  }
}

export default PasDecrement;
