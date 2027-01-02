# Security Specification — AIM Shipping Containers Pro

## Core Security Invariants
1. **Default Deny**: Every unmatched path is denied (`allow read, write: if false;`).
2. **Verified Identity for Writes**: Standard writes require `request.auth != null && request.auth.token.email_verified == true`.
3. **Trusted Admin Authorization**: Admin access is granted exclusively to `request.auth.token.email == 'tewauri@gmail.com' && request.auth.token.email_verified == true` OR verified existence of `/admins/$(request.auth.uid)`. Client-supplied `role`/`isAdmin` fields are rejected on customer profiles.
4. **PII Isolation**:
   - `/orders/{orderId}` contains customer email, phone, and delivery address; readable strictly by owner (`ownerId == request.auth.uid`) or admin.
   - `/customers/{userId}` is readable strictly by that `userId` or admin.
   - `/inquiries/{inquiryId}` is readable strictly by owner or admin.
   - `/orderTracking/{trackingId}` disables `list` (`allow list: if false;`) and allows single-doc `get` using an unguessable SHA-256 key (`orderNumber:email`), storing zero PII.
5. **Immutable Audit & Ownership Fields**: `ownerId`, `createdAt`, `order_number`, and `tracking_key` cannot be changed after creation. `createdAt`/`updatedAt` must equal `request.time`.
6. **Bounded Arrays & Strict Schemas**: `line_items` and `item_summaries` are capped at `1..25` items with first-element map validation; `image_urls` capped at `1..10`; `grading_checklist` capped at `0..20`.
7. **State Transition Guard**: Customers can create orders ONLY in `Pending Payment` status and inquiries ONLY in `New` status with empty `admin_response`. Only admins can transition statuses or record tracking/payment updates.

## Adversarial Test Cases ("Dirty Dozen")
1. Unauthenticated read of `/orders` → **DENY**.
2. Unauthenticated `list` on `/orderTracking` → **DENY**.
3. Unauthenticated `create` on `/products` → **DENY**.
4. Customer reading another user's `/orders/{otherId}` → **DENY**.
5. Customer creating `/orders/{id}` with `order_status: "Delivered"` or `payment_status: "Paid"` → **DENY**.
6. Customer updating their own `/orders/{id}` to mark `payment_status: "Paid"` → **DENY**.
7. Customer writing `isAdmin: true` or `role: "admin"` into `/customers/{uid}` → **DENY**.
8. Customer creating `/admins/{uid}` to self-escalate → **DENY**.
9. Customer creating `/inquiries/{id}` with `status: "Quoted"` or non-empty `admin_response` → **DENY**.
10. Customer spoofing `ownerId` on `/orders` or `/inquiries` → **DENY**.
11. Backdating `createdAt` or `updatedAt` instead of `serverTimestamp()` → **DENY**.
12. Oversized `line_items` array (> 25) or negative `price`/`stock_quantity` on `/products` → **DENY**.
