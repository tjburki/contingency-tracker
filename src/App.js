import React from 'react';
import logo from './logo.svg';
import './App.css';
import ListContainer from './components/list/list-container';
import {connect} from 'react-redux';

function App({editing, properties, editProperty}) {
  return (
    <div className="App">
      {
        editing ? <ListContainer /> : <div style={{maxWidth: 800, margin: 'auto'}}>{properties.map(p => { 
          const soonestDate = p.contingencies.length ? p.contingencies.reduce((a, b) => a.date > b.date ? b : a).date : new Date();
          const timeDiff = Math.abs(soonestDate.getTime() - new Date().getTime());
          const diffDays = Math.ceil(timeDiff / (1000 * 3600 * 24)); 
          const dateClass = diffDays <= 2 ? 'danger' : diffDays <= 7 ? 'warning' : '';
          return <div key={p.id} className='list-item' onClick={() => editProperty(p.id)} style={{fontSize: '1.3rem', cursor: 'pointer', display: 'flex', justifyContent: 'space-between'}}>
            <div>{p.address}, {p.city}, {p.state}</div>{p.contingencies.length ? <div className={`text-${dateClass}`}>{diffDays <= 2 ? <i className='fa fa-exclamation-circle'></i> : diffDays <= 7 ? <i className='fa fa-warning'></i> : null} {soonestDate.toLocaleDateString()}</div> : null}
      </div>;})}</div>
      }
    </div>
  );
}

export default connect(state => ({editing: state.editing, properties: state.properties}), dispatch => ({editProperty: (id) => dispatch({type: 'EDIT_PROPERTY', payload: id})}))(App);
