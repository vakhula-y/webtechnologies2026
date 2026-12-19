import {
  ADD_TO_CART,
  REMOVE_FROM_CART,
  INCREMENT_QUANTITY,
  DECREMENT_QUANTITY,
  CLEAR_CART,
} from './actions';

const initialState = {
  items: [],
};

export const cartReducer = (state = initialState, action) => {
  switch (action.type) {
    case ADD_TO_CART: {
      const incoming = action.payload;
      const key = incoming.cartItemKey || `${incoming.id}__${incoming.cut || 'default'}`;
      const existingIndex = state.items.findIndex(
        (entry) => (entry.cartItemKey || `${entry.id}__${entry.cut || 'default'}`) === key
      );

      if (existingIndex !== -1) {
        const updatedItems = state.items.map((entry, idx) =>
          idx === existingIndex
            ? { ...entry, quantity: entry.quantity + (incoming.quantity || 1) }
            : entry
        );
        return {
          ...state,
          items: updatedItems,
        };
      }

      return {
        ...state,
        items: [
          ...state.items,
          {
            ...incoming,
            cartItemKey: key,
            quantity: incoming.quantity || 1,
          },
        ],
      };
    }

    case INCREMENT_QUANTITY: {
      return {
        ...state,
        items: state.items.map((entry) =>
          entry.cartItemKey === action.payload
            ? { ...entry, quantity: entry.quantity + 1 }
            : entry
        ),
      };
    }

    case DECREMENT_QUANTITY: {
      return {
        ...state,
        items: state.items
          .map((entry) =>
            entry.cartItemKey === action.payload
              ? { ...entry, quantity: entry.quantity - 1 }
              : entry
          )
          .filter((entry) => entry.quantity > 0),
      };
    }

    case REMOVE_FROM_CART: {
      return {
        ...state,
        items: state.items.filter((entry) => entry.cartItemKey !== action.payload),
      };
    }

    case CLEAR_CART: {
      return {
        ...state,
        items: [],
      };
    }

    default:
      return state;
  }
};