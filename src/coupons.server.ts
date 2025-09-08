export function getAllPossibleCouponCombinations<
  T extends { blockedTypes: Array<string> },
>(coupons: Array<T>): Array<Array<T>> {

  const results: Array<Array<T>> = []; // store valid combinations
  if (coupons.length === 0) return [];

  function dfs(index: number, chosen: Array<T>, used: Set<string>) {
    if (index === coupons.length) {
      if (chosen.length > 0) {
        results.push(chosen);
      }
      return;
    }
    dfs(index + 1, chosen, used);
    const c = coupons[index];
    const conflict = c.blockedTypes.some((t) => used.has(t));
    if (!conflict) {
      const newUsed = new Set([...used, ...c.blockedTypes]);
      dfs(index + 1, [...chosen, c], newUsed); // include current coupon
    }
  }

  dfs(0, [], new Set()); // start recursion
  return results.filter(
    (a) => !results.some((b) => a !== b && a.every((item) => b.includes(item))),
  );
}
