import React from 'react';
import DatePicker from 'react-datepicker';

const Contingency = ({contingencyTypes, id, contingencyTypeId, date, onChange, deleteContingency}) =>
    <div className='row'>
        <div className='col-6'>
            <select className='form-control' value={contingencyTypeId} onChange={e => onChange({id: id, contingencyTypeId: e.target.value, date: date})}>
                {
                    contingencyTypes.map(ct => <option key={ct.id} value={ct.id}>{ct.name}</option>)
                }
            </select>
        </div>
        <div className='col-4'>
            <DatePicker 
                className='form-control'
                selected={date}
                onSelect={d => onChange({id: id, contingencyTypeId: contingencyTypeId, date: d})}
            />
        </div>
        <div className='col-2 text-right'>
            <button className='btn btn-outline-danger' onClick={() => deleteContingency(id)}><i className='fa fa-trash-o'></i></button>
        </div>
    </div>;

export default Contingency;