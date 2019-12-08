import { createStore, applyMiddleware } from 'redux';
import { contingencyTypes } from './constants';
import thunk from 'redux-thunk';

const defaultState = {
    contingencyTypes,
    properties: [
        {
            id: 1,
            address: '123 Madeup Lane',
            city: 'Lake Mills',
            state: 'WI', 
            contingencies: [
                {
                    id: 1,
                    contingencyTypeId: 3,
                    date: new Date()
                },
                {
                    id: 2,
                    contingencyTypeId: 3,
                    date: new Date()
                }
            ]
        },
        {
            id: 2,
            address: '456 Madeup Lane',
            city: 'Lake Mills',
            state: 'WI', 
            contingencies: [
                {
                    id: 1,
                    contingencyTypeId: 5,
                    date: new Date()
                },
            ]
        }
    ],
    editing: null
};

const appReducer = (state = defaultState, action) => {
    switch(action.type) {
        case 'UPDATE_CONTINGENCY':
            const c = {...action.payload};
            const contingencies = state.editing.contingencies.map(cont => c.id == cont.id ? {...c} : {...cont});

            return {
                ...state,
                editing: {
                    ...state.editing,
                    contingencies
                }
            };
        case 'ADD_CONTINGENCY':
            let scontingencies = [...(state.editing.contingencies || [])];
            scontingencies.push({
                id: state.editing.contingencies.length ? state.editing.contingencies.reduce(function(prev, current) {
                    if (+current.id > +prev.id) {
                        return current;
                    } else {
                        return prev;
                    }
                }).id + 1 : 1, 
                contingencyTypeId: 1, 
                date: new Date()
            });

            return {
                ...state,
                editing: {
                    ...state.editing,
                    contingencies: scontingencies
                }
            };
        case 'DELETE_CONTINGENCY':
                let contingenciesWithDelete = [...state.editing.contingencies.filter(c => c.id != action.payload)];

                return {
                    ...state,
                    editing: {
                        ...state.editing,
                        contingencies: contingenciesWithDelete
                    }
                };
        case 'SAVE_PROPERTY':
            let newProperties = state.properties.map(p => p.id == action.payload ? {...state.editing} : p);
            

            return {
                ...state,
                properties: newProperties,
                editing: null
            };
        case 'CANCEL_EDITING':
            return {
                ...state,
                editing: null
            };
        case 'EDIT_PROPERTY':
            return {
                ...state,
                editing: {...state.properties.find(p => p.id == action.payload)}
            };
        default:
            return state;
    }
}

export default createStore(appReducer, applyMiddleware(thunk));