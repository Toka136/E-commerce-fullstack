export const calcGrowth = (current: number, previous: number) => {
  let rate = 0
  if (previous > 0) rate = ((current - previous) / previous) * 100
  else if (current > 0) rate = 100

  return {
    growthPercentage: Number(rate.toFixed(1)),
    isPositiveTrend: rate >= 0,
  }
}