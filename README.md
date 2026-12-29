# Merge three arrays — TypeScript

An AI-assisted practice implementation for the coding exercise. The applicant should review and understand the approach before submitting it.

`merge(collection_1, collection_2, collection_3)` returns the merged ascending array. The first and third inputs are ascending and the second is descending. Inputs are assumed to contain finite non-negative integers, as specified. No sorting function is used; repeated numbers are preserved and inputs are not mutated.

## Setup and run

Install Node.js 24 or newer and npm. This project has no third-party dependencies (Node runs TypeScript directly and includes a test runner).

```sh
npm install
npm start
npm test
```

The example prints `[0, 1, 2, 3, 4, 4, 8, 9, 10]`.

## Approach

Use three pointers: begin at index 0 of the first and third arrays, and the last index of the second. The three current values are the smallest remaining values from each source. Append the smallest, move its pointer one position, and repeat until all elements have been consumed. An exhausted pointer is treated as positive infinity.

For lengths a, b and c, every iteration consumes exactly one element, so time complexity is O(a+b+c), and the auxiliary space excluding the returned array is O(1). The returned array requires O(a+b+c) space. Unit tests cover interleaving, repeated values, empty arrays, uneven lengths, and immutability.
