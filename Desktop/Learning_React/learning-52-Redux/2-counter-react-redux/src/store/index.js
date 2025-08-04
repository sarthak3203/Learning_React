import {createStore} from "redux";

const INITIAL_VALUE = {
    counter: 0,
    privacy: false
};

const counterReducer=(store=INITIAL_VALUE,action)=>{
    if(action.type=='INCREMENT'){
        return {counter: store.counter+1, privacy:store.privacy,};
    } else if(action.type=='DECREMENT'){
        return {counter: store.counter-1, privacy:store.privacy,}; //we need to return every item stored in the store everytime we perform an action, this is a PROBLEM bcos what if we have 100 things in the store then we have to return all the 99 things even if we change the value of 1 thing
        //  1st SOLUTION is REACT-REDUX TOOLKIT
    }  else if(action.type=='ADDITION'){
        //2nd SOLUTION
        return {...store, counter: store.counter+ Number(action.payload.num),};
        //we will copy all the existing keys or  values in the store using spread operator and will only mention the key or value which we have to change, COUNTER in this case
    }  else if(action.type=='SUBTRACTION'){
        return {counter: store.counter-Number(action.payload.num), privacy:store.privacy,};
    } else if(action.type=='PRIVACY_TOGGLE'){
        return {...store, privacy: !store.privacy}; 
        //here we copied all the store values including counter so no need to return counter seperately and we only returning privacy seperately bcos we are changing its value.
    }
    return store;
}

const counterStore = createStore(counterReducer);


export default counterStore;
