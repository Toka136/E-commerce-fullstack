export type MonthRanges = {
  startOfCurrentMonth: Date
  startOfPreviousMonth: Date
}

export const getMonthRanges = (now = new Date()): MonthRanges => ({
  startOfCurrentMonth: new Date(now.getFullYear(), now.getMonth(), 1),
  startOfPreviousMonth: new Date(now.getFullYear(), now.getMonth() - 1, 1),
})