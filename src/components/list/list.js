import React from 'react';
import Contingency from './contingency';

const List = ({contingencyTypes, property, updateContingency, addContingency, deleteContingency, saveProperty, cancel}) =>
    <div style={{maxWidth: 800, margin: 'auto'}}>
        <div className='row flex align-items-center'>
            <div className='col-6 text-left'>
                <h2>{property.address}</h2>
                <h4>{property.city}, {property.state}</h4>
            </div>
            <div className='col-6 text-right'>
                <button className='btn btn-outline-primary' onClick={addContingency}><i className='fa fa-plus'></i> Add Contingency</button>
            </div>
        </div>
        {
            property.contingencies && property.contingencies.length ? property.contingencies.map((c, i) => <div className='list-item'><Contingency key={i} contingencyTypes={contingencyTypes} id={c.id} contingencyTypeId={c.contingencyTypeId} date={c.date} 
            onChange={updateContingency} deleteContingency={deleteContingency} /></div>)
            : <div className='row text-center' style={{fontSize: '1.3rem', height: 38}}><div className='col-12'><i>Please add a contingency</i></div></div>
        }
        <div className='row btn-row'>
            <div className='col-12 text-right'>
                <button style={{marginRight: 15}} className='btn btn-outline-dark' onClick={cancel}><i className='fa fa-times'></i> Cancel</button>
                <button className='btn btn-outline-success' onClick={() => saveProperty(property.id)}><i className='fa fa-save'></i> Save Property</button>
            </div>
        </div>
    </div>;

export default List;