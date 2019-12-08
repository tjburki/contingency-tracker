import React from 'react';
import Contingency from './contingency';

const List = ({property, updateContingency, deleteContingency, saveProperty, cancel, updateAddress, updateCity, updateState}) =>
    <form onSubmit={e => { e.preventDefault(); saveProperty(property.id);}}>
        <div className='row'>
            <div className='col-6'>
                <input required className='form-control' type='text' value={property.address} placeholder='Address' onChange={e => updateAddress(e.target.value)} />
            </div>
            <div className='col-4'>
                <input required className='form-control' type='text' value={property.city} placeholder='City' onChange={e => updateCity(e.target.value)} />
            </div>
            <div className='col-2'>
                <input required className='form-control' type='text' value={property.state} placeholder='State' onChange={e => updateState(e.target.value)} />
            </div>
        </div>
        {
            property.contingencies && property.contingencies.length 
                ?   property.contingencies.map((c, i) => 
                        <div className='list-item'>
                            <Contingency 
                                key={i} 
                                id={c.id} 
                                name={c.name} 
                                date={c.date} 
                                onChange={updateContingency} 
                                deleteContingency={deleteContingency} 
                            />
                        </div>
                    )
                :   <div className='row text-center' style={{fontSize: '1.3rem', height: 38}}>
                        <div className='col-12'>
                            <i>Please add a contingency</i>
                        </div>
                    </div>
        }
        <div className='row btn-row'>
            <div className='col-12 text-right'>
                <button type='button' style={{marginRight: 15}} className='btn btn-outline-dark' onClick={cancel}><i className='fa fa-times'></i> Cancel</button>
                <button type='submit' className='btn btn-outline-success'><i className='fa fa-save'></i> Save Property</button>
            </div>
        </div>
    </form>;

export default List;