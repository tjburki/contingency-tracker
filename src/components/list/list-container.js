import { connect } from 'react-redux';
import List from './list';

const mapStateToProps = (state) => {
    console.log(state);
    return {
        property: state.editing
    };
};

const mapDispatchToProps = (dispatch) => {
    return {
        updateContingency: (contingency) => dispatch({type: 'UPDATE_CONTINGENCY', payload: contingency}),
        addContingency: () => dispatch({type: 'ADD_CONTINGENCY'}),
        deleteContingency: (id) => dispatch({type: 'DELETE_CONTINGENCY', payload: id}),
        saveProperty: (id) => dispatch({type: 'SAVE_PROPERTY', payload: id}),
        cancel: () => dispatch({type: 'CANCEL_EDITING'}),
        updateAddress: (address) => dispatch({type: 'UPDATE_ADDRESS', payload: address}),
        updateCity: (city) => dispatch({type: 'UPDATE_CITY', payload: city}),
        updateState: (s) => dispatch({type: 'UPDATE_STATE', payload: s})
    };
};

export default connect(mapStateToProps, mapDispatchToProps)(List);