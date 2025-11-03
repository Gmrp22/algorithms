### Selection Sort – Overview
#### 1️⃣ Main Idea

- Selection Sort is a comparison-based sorting algorithm that works by:

- Scanning the list to find the smallest (or largest) element.

- Placing it in the correct position in the sorted portion of the list.

- Repeating the process for the remaining unsorted portion.

- It’s called “selection” because in each step, the algorithm selects the minimum (or maximum).

#### 2️⃣ Key Characteristics
| Feature | Detail |
|---------|--------|
| Type | Comparison-based, in-place |
| Time Complexity | O(n²) in best, average, and worst cases |
| Space Complexity | O(1) — works directly on the input array |
| Stability | ❌ Not stable in the classic version |
| When to use | Small arrays, simple implementation |
| When to avoid | Large arrays, due to inefficiency |

#### 3️⃣ Stability

- Classic Selection Sort is not stable: swapping elements can change the relative order of duplicates.

- Stable Selection Sort modifies the algorithm by shifting elements instead of swapping.

- This way, duplicate elements retain their original relative order, though the time complexity remains O(n²).

#### 4️⃣ Comparison with Other Sorting Algorithms
| Algorithm | Time Complexity | Stable | Notes |
|-----------|----------------|--------|-------|
| Selection Sort (classic) | O(n²) | ❌ No | Simple, in-place, inefficient for large lists |
| Selection Sort (stable) | O(n²) | ✅ Yes | Preserves duplicates’ order |
| Insertion Sort | O(n²) | ✅ Yes | Faster for nearly sorted lists |
| Merge Sort | O(n log n) | ✅ Yes | Much faster for large lists, uses extra memory |

#### 5️⃣ Advantages

- Very simple to understand and implement.

- In-place sorting; doesn’t require extra memory.

- Useful for small datasets or when simplicity matters more than speed.

#### 6️⃣ Disadvantages

- Inefficient for large lists (O(n²)).

- Classic version is not stable, which can be an issue with duplicates.

- Makes unnecessary comparisons even if the array is partially sorted.