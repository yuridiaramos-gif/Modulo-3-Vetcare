export interface VetServiceItem {
  id: number;
  name: string;
  category: string;
}

export interface VetcareState {
  readNowItems: VetServiceItem[];
}

export const initialVetcareState: VetcareState = {
  readNowItems: []
};

// Action Type
export const READ_NOW_ACTION = '[Favorites] Read Now VetCare';

// Action Creator
export function readNowAction(item: VetServiceItem) {
  return {
    type: READ_NOW_ACTION,
    payload: item
  };
}

// Reducer
export function vetcareReducer(
  state: VetcareState = initialVetcareState,
  action: { type: string; payload?: VetServiceItem }
): VetcareState {
  switch (action.type) {
    case READ_NOW_ACTION: {
      if (!action.payload) return state;
      const exists = state.readNowItems.some((i) => i.id === action.payload!.id);
      return {
        ...state,
        readNowItems: exists
          ? state.readNowItems
          : [...state.readNowItems, action.payload]
      };
    }
    default:
      return state;
  }
}

// Selector (API del Store de Redux)
export function selectReadNowItems(state: VetcareState): VetServiceItem[] {
  return state.readNowItems;
}
