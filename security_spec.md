# Security Specification - Jim Moktadir Portfolio

## 1. Data Invariants
- **Projects**:
    - Must have a non-empty `title` (max 100 chars).
    - Must have a valid `videoUrl` (max 500 chars).
    - `category` must be one of the predefined types.
    - `createdAt` must be a server timestamp.
- **Reviews**:
    - `rating` must be an integer between 1 and 5.
    - `comment` must be a string (max 1000 chars).
    - `userName` must be a string (max 50 chars).

## 2. The Dirty Dozen Payloads (Target: Rejection)
1. **Empty Project**: `{}` (Missing required fields)
2. **Infinite Title**: `{ "title": "A" * 10000, ... }` (DoS via large strings)
3. **Invalid Category**: `{ "category": "Hacking", ... }` (Schema violation)
4. **Spoofed Creation Date**: `{ "createdAt": "2000-01-01", ... }` (Temporal integrity violation)
5. **Rating Overflow**: `{ "rating": 6 }` (Boundary violation)
6. **Negative Rating**: `{ "rating": -1 }` (Boundary violation)
7. **Massive ID**: Document ID longer than 128 chars.
8. **Shadow Field Update**: Trying to add `isVerified: true` to a review.
9. **Project Deletion by Non-Admin**: Attempting to delete without a valid session (client-side password check handled, but rules should ideally restrict).
10. **Review Hijack**: Attempting to update an existing review (Reviews should be immutable once posted).
11. **Script Injection in Comment**: `{ "comment": "<script>alert(1)</script>" }` (Handled by sanitizer or strict size limits).
12. **Blanket Query Scraping**: Attempting to list reviews without any constraints if rules were too open (though here read is public).

## 3. Test Runner
I will verify these patterns via the security rules logic.
