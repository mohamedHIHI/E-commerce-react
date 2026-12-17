const actionLogger = function (api) {
    return function (next) {
        return function (action) {
            console.log("Action:", action.type);
            console.log("Payload:", action.payload);
            console.log("State before:", api.getState());
            const nextResult = next(action);
            console.log("State after:", api.getState());
            return nextResult;
        };
    };
};

export default actionLogger;
