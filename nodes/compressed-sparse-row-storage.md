---
id: compressed-sparse-row-storage
title: "Compressed Sparse Row Storage"
summary: "Compressed sparse row storage keeps row boundaries, column indices and stored values instead of allocating every matrix position, trading index overhead and update cost for sparse access."
type: concept
tags: [computing/data-structures]
prereqs: [matrix-multiplication, memory-hierarchy]
sources: [https://docs.scipy.org/doc/scipy/reference/generated/scipy.sparse.csr_matrix.html]
status: explained
created: 2026-12-04
updated: 2026-12-04
---

# Compressed Sparse Row Storage

## Meaning

Compressed sparse row (CSR) storage represents a matrix using three indexed sequences: stored values, their column positions, and the boundaries of each row. Missing positions ordinarily denote zero. Sparse storage is a physical representation, not a different definition of [[matrix-multiplication]]. Explicit stored zeros are possible and need not be useful.

## Mechanism and example

Consider a three-row, four-column matrix with rows `[0,5,0,2]`, `[0,0,0,0]`, and `[7,0,3,0]`. One canonical sorted CSR representation uses values `[5,2,7,3]`, column indices `[1,3,0,2]`, and row pointers `[0,2,2,4]`, with zero-based indexing.

Row i occupies positions row_pointer[i] up to but excluding row_pointer[i+1] in the other two sequences. Row zero therefore reads values 5 and 2 at columns 1 and 3. Row one has equal boundaries 2 and 2 and is empty. Row two reads 7 and 3 at columns 0 and 2. The final pointer equals the stored-entry count, four.

For m rows, n columns and s stored entries, CSR needs s values, s column indices and m+1 row pointers, plus metadata. Dense storage needs m×n values. With eight-byte values and four-byte indices/pointers, this toy CSR payload is 4×8 + 4×4 + 4×4=64 bytes, while dense values occupy 3×4×8=96 bytes. Object overhead and alignment are excluded. At greater density, indices can erase the saving.

## Boundaries and validation

[[memory-hierarchy]] explains why contiguous row reads can help locality while indirect column reads remain costly. Fast row access does not imply fast column slicing or structural insertion. Sorting, duplicate coordinates, index width, explicit zeros and format conversion affect both cost and semantics; canonical representations usually sort indices and combine duplicates under a declared rule.

Validate shapes, monotone row pointers, final pointer length, column bounds and reconstruction against a small dense reference. Include empty rows, duplicate positions and zero-valued stored entries. Sparse products can become dense even when both inputs are sparse. Does fewer stored input values guarantee smaller total execution memory? No: indices, intermediate results and workspace also count.

## Prerequisites

- [[matrix-multiplication]]
- [[memory-hierarchy]]

## Sources

- <https://docs.scipy.org/doc/scipy/reference/generated/scipy.sparse.csr_matrix.html>
