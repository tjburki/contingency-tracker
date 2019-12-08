import { createStore, compose, applyMiddleware } from 'redux';
import { contingencyTypes } from './constants';
import thunk from 'redux-thunk';
import persistState from 'redux-localstorage';
import {updatePropertyInArray} from './helpers';

const defaultState = {
    properties: [],
    editing: null
};

const defaultContingencies = contingencyTypes.map(ct => ({
    id: ct.id, 
    name: ct.name,
    date: null
}));

const appReducer = (state = defaultState, action) => {
    switch(action.type) {
        case 'ADD_PROPERTY':
            let properties = [...state.properties];
            const nextId = (properties.length ? (properties.reduce(function(prev, current) {
                if (+current.id > +prev.id) {
                    return current;
                } else {
                    return prev;
                }
            }).id || 0) : 0) + 1;
            const newProperty = {
                id: nextId,
                address: '',
                city: '',
                state: 'WI', 
                contingencies: defaultContingencies
            };
            return {
                ...state,
                editing: newProperty
            };
        case 'UPDATE_ADDRESS':
            return {
                ...state,
                    editing: {
                        ...state.editing,
                        address: action.payload
                    }
            };
        case 'UPDATE_CITY':
            return {
                ...state,
                editing: {
                    ...state.editing,
                    city: action.payload
                }
            };
        case 'UPDATE_STATE':
            return {
                ...state,
                editing: {
                    ...state.editing,
                    state: action.payload
                }
            };
        case 'UPDATE_CONTINGENCY':
            const c = {...action.payload};
            const contingencies = updatePropertyInArray(state.editing.contingencies, c.id, 'date', c.date);

            return {
                ...state,
                editing: {
                    ...state.editing,
                    contingencies
                }
            };
        case 'SAVE_PROPERTY':
            let newProperties = [...state.properties];
            let existingProperty = newProperties.find(p=> p.id == action.payload);
            if (existingProperty) {
                newProperties = newProperties.map(p => p.id == action.payload ? state.editing : p);
            }
            else {
                newProperties.push(state.editing);
            }
            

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

const enhancer = compose(applyMiddleware(thunk), persistState());

export default createStore(appReducer, defaultState, enhancer);