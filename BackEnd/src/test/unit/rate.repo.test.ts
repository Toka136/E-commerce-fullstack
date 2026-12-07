import {
  vi,
  describe,
  beforeEach,
  it,
  expect,
} from "vitest";

import { addRate, deleteRate, editRate } from "../../modules/Books/book.repo";


const {  mockBookRate } = vi.hoisted(() => ({


  mockBookRate: {
    findUnique: vi.fn(),
    update: vi.fn(),
  },
}));

vi.mock("../../config/prisma",()=>({
    prisma:{
        bookRate:mockBookRate
    }
}))
beforeEach(() => {
  vi.clearAllMocks();
});
describe("addRate", () => {
  it("should calculate and update the average rate", async () => {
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

    const result = await addRate("1", 5);

    expect(result.average).toBeCloseTo(4.33);

    expect(mockBookRate.findUnique).toHaveBeenCalledWith({
      where: { bookId: "1" },
    });

    expect(mockBookRate.update).toHaveBeenCalledWith({
      where: { bookId: "1" },
      data: {
        average: 13 / 3,
        count: 3,
      },
    });
  });

  it("should throw an error if book rate does not exist", async () => {
    mockBookRate.findUnique.mockResolvedValue(null);

    await expect(addRate("1", 5)).rejects.toThrow(
      "Book rate not found"
    );

    expect(mockBookRate.update).not.toHaveBeenCalled();
  });
});
describe("editRate", () => {
  it("should update average rate when a user edits their rating", async () => {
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

    const result = await editRate("1", 5, 4);

    expect(result.average).toBe(4.5);

    expect(mockBookRate.findUnique).toHaveBeenCalledWith({
      where: { bookId: "1" },
    });

    expect(mockBookRate.update).toHaveBeenCalledWith({
      where: { bookId: "1" },
      data: {
        average: 4.5,
      },
    });
  });

  it("should throw an error if book rate does not exist", async () => {
    mockBookRate.findUnique.mockResolvedValue(null);

    await expect(
      editRate("1", 5, 4)
    ).rejects.toThrow("Book rate not found");

    expect(mockBookRate.update).not.toHaveBeenCalled();
  });
});
describe("deleteRate", () => {
  it("should update average and count when a rating is deleted", async () => {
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

    const result = await deleteRate("1", 5);

    expect(result.average).toBe(3);
    expect(result.count).toBe(1);

    expect(mockBookRate.update).toHaveBeenCalledWith({
      where: { bookId: "1" },
      data: {
        average: 3,
        count: 1,
      },
    });
  });

  it("should throw an error if book rate does not exist", async () => {
    mockBookRate.findUnique.mockResolvedValue(null);

    await expect(
      deleteRate("1", 5)
    ).rejects.toThrow("Book rate not found");

    expect(mockBookRate.update).not.toHaveBeenCalled();
  });
});