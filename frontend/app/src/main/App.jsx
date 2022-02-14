import React from 'react';
import './App.css';
import Login from '../pages/Login'
import Register from '../pages/Register'
import NotFound from '../pages/NotFound'
import User from '../pages/User'
import {BrowserRouter as Router, Switch, Route} from 'react-router-dom'

function App() {
  return (
    <Router>
    <div className="App">
      <Switch>
        <Route exact path='/' component={Login}/>
        <Route exact path='/register' component={Register}/>
        <Route exact path='/user/id=:id' component={User}/>
        <Route path="*" component={NotFound} />
      </Switch>
    </div>
    </Router>
  );
}

export default App;
