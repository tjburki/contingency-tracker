import React from 'react';

class Property extends React.Component {
    render() {
        const {id, address, city, state, contingencies, editProperty} = this.props;
        const cs = contingencies.filter(c => c.date && new Date(c.date) > new Date());
        debugger;
        let soonestContingency = cs.reduce((a, b) => !a.date || new Date(a.date) > new Date(b.date) ? b : a, {});
        const soonestDate = new Date(soonestContingency.date || new Date());
        const timeDiff = Math.abs(soonestDate.getTime() - new Date().getTime());
        const diffDays = Math.ceil(timeDiff / (1000 * 3600 * 24)); 
        const dateClass = diffDays <= 2 ? 'danger' : diffDays <= 7 ? 'warning' : '';

        return (
            <div 
                key={id} 
                className='list-item' 
                onClick={() => editProperty(id)} 
                style={{fontSize: '1.3rem', 
                cursor: 'pointer', 
                display: 'flex', 
                justifyContent: 'space-between', alignItems: 'center'}}
            >
                <div className='row'>
                    <div className='col-12'>
                        {address}
                    </div>
                    <div className='col-12' style={{fontSize: '1.1rem'}}>
                        {city}, {state}
                    </div>
                </div>
                <div style={{fontSize: '1rem'}}>
                {
                    soonestContingency.date
                        ?   <div 
                                className={`text-${dateClass}`}
                            >
                                {
                                    soonestContingency.name
                                } 
                                {   
                                    <span style={{paddingLeft: 15}}>{soonestDate.toLocaleDateString('en-us', {month: '2-digit', day: '2-digit', year: 'numeric'})}</span>
                                }
                            </div> 
                        :   <i>No&nbsp;upcoming&nbsp;contingencies</i>
                }
                </div>
            </div>
        );
    }
}

export default Property;