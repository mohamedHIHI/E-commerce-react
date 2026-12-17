const startState = { items: [] };

export default function ordersHandler(state = startState, action) {
    switch (action.type) {
        case "ADD_ORDER":
            return { ...state, items: [...state.items, action.payload] };
        default:
            return state;
    }
}
