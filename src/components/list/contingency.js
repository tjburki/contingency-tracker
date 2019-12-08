import React from 'react';
import DatePicker from 'react-datepicker';

const Contingency = ({id, name, date, onChange}) =>
    <div className='row flex align-items-center'>
        <div className='col-6 col-md-8'>
            {name}
        </div>
        <div className='col-6 col-md-4'>
            <DatePicker 
                className='form-control'
                selected={date ? new Date(date) : null}
                onSelect={d => onChange({id: id, date: d})}
                placeholderText='Date'
            />
        </div>
    </div>;

export default Contingency;