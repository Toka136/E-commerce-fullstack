"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateBookSchema = exports.addBookSchema = void 0;
const z = __importStar(require("zod"));
exports.addBookSchema = z.object({
    title: z.string().min(3),
    author: z.string().min(3),
    description: z.string().min(3),
    price: z.coerce.number().positive(),
    stock: z.coerce.number().int().min(0),
    image: z.string().min(3).optional(),
    slug: z.string().min(1),
    pages: z.coerce.number().int().min(1)
});
exports.updateBookSchema = z.object({
    id: z.string().min(1),
    title: z.string().min(3).optional(),
    author: z.string().min(3).optional(),
    description: z.string().min(3).optional(),
    price: z.coerce.number().positive().optional(),
    stock: z.coerce.number().int().min(0).optional(),
    image: z.string().min(3).optional(),
    coverImage: z.string().min(3).optional(),
    slug: z.string().min(1).optional(),
    pages: z.coerce.number().int().min(1).optional()
});
//# sourceMappingURL=book.validation.js.map