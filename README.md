# vanever_case_study

This repository contains a TypeScript function ```getAllPossibleCouponCombinations``` that generates all maximal sets of coupons while respecting blocked types.

## Installation

```bash
npm install
```

## Function Overview

```bash
export function getAllPossibleCouponCombinations<T extends { blockedTypes: Array<string> }>(
  coupons: Array<T>
): Array<Array<T>>
```

- Input: an array of coupons. Each coupon has a blockedTypes array specifying which types it conflicts with.
- Output: an array of arrays where each inner array is a maximal set of non-conflicting coupons.

## Approach and Assumptions

### Assumptions

- Each coupon is an object with a blockedTypes array of strings.
- Coupons may have no blocked types (blockedTypes: []) meaning they can be combined with any other coupon.
- Each coupon object is treated as unique. Two coupons with identical blockedTypes are considered distinct entities in combinations.
- The function should only return maximal combinations, i.e. combinations that are not a subset of any other combination.
    - Example: If [A, B] is a valid combination [A] should not appear in the final results unless it cannot be combined with any other coupon.
- Conflicts are determined strictly based on the blockedTypes array.
- Coupons with an empty blockedTypes array do not conflict with any other coupon and can always be included in a combination.
- The order of coupons in a combination is not important. [A, B] is considered the same as [B, A].
- Only combinations containing at least one coupon are included in the results.
- I assume the number of coupons is small enough for a recursive DFS approach.
    - For very large coupon lists performance optimizations may be required (e.g. pruning early).

### Approach

The function uses recursive DFS (Depth-First Search) to explore all possible combinations of coupons:

- Recursive exploration
    - For each coupon, two options are considered: include it (if no conflict) or skip it.
    - Recursion naturally handles generating all possible subsets.
- Conflict tracking
    - A ```Set``` keeps track of used blocked types in the current combination.
    - A coupon is only included if none of its blockedTypes conflict with the used set.
- Building results & filtering
    - Valid combinations are added to a results array and after all combinations are generated subsets are removed.
- The dfs function is nested inside the main function to keep scope limited and access results directly.

### Why This Approach

Because it is a natural and simple way to generate all possible combinations of coupons. Each coupon can either be included or skipped and recursion allows us to explore all subsets cleanly without complex nested loops. Conflict checking is straightforward using a ``` Set ``` to track blocked types and nesting the recursive helper function keeps the code readable and scoped.

I have also considered other approaches such as brute force where all possible subsets are generated and filtered for conflicts and a graph-based approach where coupons are treated as nodes and edges represent conflicts. However brute force is inefficient for larger datasets and a graph-based approach adds unnecessary complexity for the small number of coupons in this case. 

Overall recursive DFS balances between simplicity and maintainability which makes it a suitable choice for this problem.

### Time and Space Complexity

- Time Complexity: O(2^n * n)
    - There are 2^n possible subsets for n coupons and for each subset checking conflicts and filtering subsets takes up to O(n) time.
- Space Complexity: O(2^n * n)
    - The recursion stack can go as deep as n and the results array stores all maximal combinations which in the worst case can be exponential in size.

## Running Tests

Tests are written using Jest:

```bash
npm test
```

### Edge Cases Considered

While not all edge cases are included in the provided test suite the function has been designed to handle them correctly:

- Empty input array: Returns an empty array as there are no coupons to combine.
- Single coupon: Returns an array containing that single coupon as a valid combination.
- All coupons conflict with each other: Only single-coupon combinations are returned since no two coupons can co-exist.
- All coupons have empty blockedTypes: All coupons can be combined into a single maximal set.
___ 
Thank you for reviewing this mini case study. I look forward to your feedback and the opportunity to discuss my solution.