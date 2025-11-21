import React, { Component } from "react";

class Valeur extends Component {
  render() {
    return (
      <div className="valeur-box">
        {this.props.counter}
      </div>
    );
  }
}

export default Valeur;
