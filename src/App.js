import React from 'react';
import './App.css';
import ListContainer from './components/list/list-container';
import {connect} from 'react-redux';
import Property from './components/property';

function App({editing, properties, editProperty, addProperty}) {
  return (
    <div className="App">
      <div className='header'>
        <div>
          <span>
            <i className='fa fa-sun-o'></i> Shine
          </span>
          <span className='app-name'>
            Contingency Tracker
          </span>
        </div>
        <div style={{display: 'flex', alignItems: 'center'}}>
          {
            !editing
            ? <button 
                className='btn btn-outline-light'
                onClick={addProperty}
              >
                <i className='fa fa-plus'></i> Add Property
              </button>
            : null
          }
        </div>
      </div>
      <div style={{maxWidth: 800, margin: 'auto', padding: 25, marginTop: 75}}>
      {
        editing 
          ?   <ListContainer /> 
          :   <div>
                {
                  properties.length 
                    ?   properties.map(p => <Property {...p} editProperty={editProperty} />) 
                    :   <div className='row text-center' style={{fontSize: '1.3rem', height: 38}}>
                          <div className='col-12'>
                            <i>Please add a property to begin</i>
                          </div>
                        </div>
                }
              </div>
      }
      </div>
    </div>
  );
}

export default connect(state => ({editing: state.editing, properties: state.properties}), 
dispatch => ({
  editProperty: (id) => dispatch({type: 'EDIT_PROPERTY', payload: id}), 
  addProperty: () => dispatch({type: 'ADD_PROPERTY'})
}))(App);
