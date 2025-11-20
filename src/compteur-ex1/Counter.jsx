import React, { Component } from "react";
import Valeur from "./Valeur";
import PasIncrement from "./PasIncrement";
import PasDecrement from "./PasDecrement";

class Counter extends Component {
  constructor(props) {
    super(props);

    this.state = {
      counter: 0
    };
  }

  // Boutons principaux
  incrementer = () => {
    this.setState({ counter: this.state.counter + 2 });
  };

  decrementer = () => {
    this.setState({ counter: this.state.counter - 2 });
  };

  initialiser = () => {
    this.setState({ counter: 0 });
  };

  // Boutons pas increment 
  incrementPar = (valeur) => {
    this.setState({ counter: this.state.counter + valeur });
  };

  // Boutons pas decrement 
  decrementPar = (valeur) => {
    this.setState({ counter: this.state.counter - valeur });
  };

  render() {
    return (
      <div className="counter-container">

        <Valeur counter={this.state.counter} />

        <div className="buttons-row">
          <button className="btn" onClick={this.incrementer}>
            Incrementer
          </button>

          <button className="btn" onClick={this.decrementer}>
            Decrementer
          </button>

          <button className="btn" onClick={this.initialiser}>
            Initialiser
          </button>
        </div>

        <PasIncrement incrementPar={this.incrementPar} />
        <PasDecrement decrementPar={this.decrementPar} />

      </div>
    );
  }
}

export default Counter;


