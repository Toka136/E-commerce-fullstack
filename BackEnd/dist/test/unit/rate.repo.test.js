"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
Object.defineProperty(exports, "__esModule", { value: true });
const vitest_1 = require("vitest");
const book_repo_1 = require("../../modules/Books/book.repo");
const { mockBookRate } = vitest_1.vi.hoisted(() => ({
    mockBookRate: {
        findUnique: vitest_1.vi.fn(),
        update: vitest_1.vi.fn(),
    },
}));
vitest_1.vi.mock("../../config/prisma", () => ({
    prisma: {
        bookRate: mockBookRate
    }
}));
(0, vitest_1.beforeEach)(() => {
    vitest_1.vi.clearAllMocks();
});
(0, vitest_1.describe)("addRate", () => {
    (0, vitest_1.it)("should calculate and update the average rate", () => __awaiter(void 0, void 0, void 0, function* () {
        mockBookRate.findUnique.mockResolvedValue({
            bookId: "1",
            average: 4,
            count: 2,
        });
        mockBookRate.update.mockResolvedValue({
            bookId: "1",
            average: 4.33,
            count: 3,
        });
        const result = yield (0, book_repo_1.addRate)("1", 5);
        (0, vitest_1.expect)(result.average).toBeCloseTo(4.33);
        (0, vitest_1.expect)(mockBookRate.findUnique).toHaveBeenCalledWith({
            where: { bookId: "1" },
        });
        (0, vitest_1.expect)(mockBookRate.update).toHaveBeenCalledWith({
            where: { bookId: "1" },
            data: {
                average: 13 / 3,
                count: 3,
            },
        });
    }));
    (0, vitest_1.it)("should throw an error if book rate does not exist", () => __awaiter(void 0, void 0, void 0, function* () {
        mockBookRate.findUnique.mockResolvedValue(null);
        yield (0, vitest_1.expect)((0, book_repo_1.addRate)("1", 5)).rejects.toThrow("Book rate not found");
        (0, vitest_1.expect)(mockBookRate.update).not.toHaveBeenCalled();
    }));
});
(0, vitest_1.describe)("editRate", () => {
    (0, vitest_1.it)("should update average rate when a user edits their rating", () => __awaiter(void 0, void 0, void 0, function* () {
        mockBookRate.findUnique.mockResolvedValue({
            bookId: "1",
            average: 4,
            count: 2,
        });
        mockBookRate.update.mockResolvedValue({
            bookId: "1",
            average: 4.5,
            count: 2,
        });
        const result = yield (0, book_repo_1.editRate)("1", 5, 4);
        (0, vitest_1.expect)(result.average).toBe(4.5);
        (0, vitest_1.expect)(mockBookRate.findUnique).toHaveBeenCalledWith({
            where: { bookId: "1" },
        });
        (0, vitest_1.expect)(mockBookRate.update).toHaveBeenCalledWith({
            where: { bookId: "1" },
            data: {
                average: 4.5,
            },
        });
    }));
    (0, vitest_1.it)("should throw an error if book rate does not exist", () => __awaiter(void 0, void 0, void 0, function* () {
        mockBookRate.findUnique.mockResolvedValue(null);
        yield (0, vitest_1.expect)((0, book_repo_1.editRate)("1", 5, 4)).rejects.toThrow("Book rate not found");
        (0, vitest_1.expect)(mockBookRate.update).not.toHaveBeenCalled();
    }));
});
(0, vitest_1.describe)("deleteRate", () => {
    (0, vitest_1.it)("should update average and count when a rating is deleted", () => __awaiter(void 0, void 0, void 0, function* () {
        mockBookRate.findUnique.mockResolvedValue({
            bookId: "1",
            average: 4,
            count: 2,
        });
        mockBookRate.update.mockResolvedValue({
            bookId: "1",
            average: 3,
            count: 1,
        });
        const result = yield (0, book_repo_1.deleteRate)("1", 5);
        (0, vitest_1.expect)(result.average).toBe(3);
        (0, vitest_1.expect)(result.count).toBe(1);
        (0, vitest_1.expect)(mockBookRate.update).toHaveBeenCalledWith({
            where: { bookId: "1" },
            data: {
                average: 3,
                count: 1,
            },
        });
    }));
    (0, vitest_1.it)("should throw an error if book rate does not exist", () => __awaiter(void 0, void 0, void 0, function* () {
        mockBookRate.findUnique.mockResolvedValue(null);
        yield (0, vitest_1.expect)((0, book_repo_1.deleteRate)("1", 5)).rejects.toThrow("Book rate not found");
        (0, vitest_1.expect)(mockBookRate.update).not.toHaveBeenCalled();
    }));
});
//# sourceMappingURL=rate.repo.test.js.map