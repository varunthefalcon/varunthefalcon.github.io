import React, { Component } from 'react';
import '@materializecss/materialize/dist/css/materialize.css';
import 'font-awesome/css/font-awesome.min.css';
import Left from "./components/left";
import Right from "./components/right";
import Choco from "./extendedProjects/choco";
import { Switch, Route } from "react-router-dom";
import './assets/css/App.css';

const main = () => {
    return (
  <div className="row">
  <div className="col s4 falconLeft falconAnimatedGradient">
    <Left />
  </div>
  <div className="col s8">
    <Right />
  </div>
</div>
);
}

class App extends Component {
  componentDidMount(){
    console.log("Full Source code is in my Portfolio repository");
  }
  render() {
    return (
      <Switch>
  <Route exact path='/choco' component={Choco}/>
  <Route path='/' component={main}/>
  </Switch>
    );
  }
}

export default App;
