import { createStore, combineReducers } from 'redux';
import { cartReducer } from './reducers';

const STORAGE_KEY = 'gemstore_cart_state';

const loadState = () => {
  try {
    const serializedState = localStorage.getItem(STORAGE_KEY);
    if (serializedState === null) {
      return undefined;
    }
    return JSON.parse(serializedState);
  } catch (err) {
    return undefined;
  }
};

const saveState = (state) => {
  try {
    const serializedState = JSON.stringify({
      cart: state.cart,
    });
    localStorage.setItem(STORAGE_KEY, serializedState);
  } catch (err) {
  }
};

const rootReducer = combineReducers({
  cart: cartReducer,
});

const preloadedState = loadState();

export const store = createStore(rootReducer, preloadedState);

store.subscribe(() => {
  saveState(store.getState());
});