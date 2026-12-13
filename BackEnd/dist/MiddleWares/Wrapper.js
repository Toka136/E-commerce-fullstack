"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const Wrapper = (asyncFunction) => {
    return (req, res, next) => {
        try {
            asyncFunction(req, res, next);
        }
        catch (err) {
            next(err);
        }
    };
};
exports.default = Wrapper;
//# sourceMappingURL=Wrapper.js.map