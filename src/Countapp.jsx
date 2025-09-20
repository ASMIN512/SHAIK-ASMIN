import React, { Component } from 'react'

export class Countapp extends Component {

    state={count:0}

    inc=()=>{

        this.setState({count:this.state.count+1})
    }
  render() {
    return (
      <div>
        <h1>counter:{this.state.count}</h1>
        <button onClick={this.inc}>Increment</button>
      </div>
    )
  }
}

export default Countapp
