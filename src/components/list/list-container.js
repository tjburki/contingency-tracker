import { connect } from 'react-redux';
import List from './list';

const mapStateToProps = (state) => {
    console.log(state);
    return {
        contingencyTypes: state.contingencyTypes,
        property: state.editing
    };
};

const mapDispatchToProps = (dispatch) => {
    return {
        updateContingency: (contingency) => dispatch({type: 'UPDATE_CONTINGENCY', payload: contingency}),
        addContingency: () => dispatch({type: 'ADD_CONTINGENCY'}),
        deleteContingency: (id) => dispatch({type: 'DELETE_CONTINGENCY', payload: id}),
        saveProperty: (id) => dispatch({type: 'SAVE_PROPERTY', payload: id}),
        cancel: () => dispatch({type: 'CANCEL_EDITING'})
    };
};

export default connect(mapStateToProps, mapDispatchToProps)(List);