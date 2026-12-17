const startState = { items: [] };

export default function favoritesHandler(state = startState, action) {
    switch (action.type) {
        case "ADD_FAVORITE": {
            const alreadyAdded = state.items.some(function (item) {
                return item.id === action.payload.id;
            });
            if (alreadyAdded) return state;
            return { ...state, items: [...state.items, action.payload] };
        }
        case "REMOVE_FAVORITE":
            return {
                ...state,
                items: state.items.filter(function (item) {
                    return item.id !== action.payload;
                })
            };
        default:
            return state;
    }
}
