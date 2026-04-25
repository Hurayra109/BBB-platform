# BBB-like Trust Directory Demo QA Checklist

## 1. Environment

- [ ] `.env.local` exists
- [ ] `NEXT_PUBLIC_SUPABASE_URL` is set
- [ ] `NEXT_PUBLIC_SUPABASE_ANON_KEY` is set
- [ ] R2 variables are set
- [ ] No service role key is exposed with `NEXT_PUBLIC_`
- [ ] `node scripts/preflight.mjs` passes

---

## 2. Public Visitor Flow

- [ ] `/` loads
- [ ] `/directory` loads
- [ ] Search by keyword works
- [ ] Category filter works
- [ ] State filter works
- [ ] City filter works
- [ ] Zip filter works
- [ ] Verified-only filter works
- [ ] Business card opens `/business/[slug]`
- [ ] Public business profile loads without login
- [ ] Approved reviews show publicly
- [ ] Published/resolved/closed complaints show publicly
- [ ] Quote/review/complaint CTA redirects to login if user is not logged in

---

## 3. Regular User Flow

Login as:

`demo.user@example.com`

- [ ] `/dashboard` redirects to `/user/dashboard`
- [ ] `/user/dashboard` loads
- [ ] Submit review works
- [ ] Review status is `pending`
- [ ] Duplicate review shows friendly error
- [ ] Review image uploads to R2
- [ ] Review media row inserts into `media_assets`
- [ ] Submit complaint works
- [ ] Complaint status is `submitted`
- [ ] Complaint image uploads to R2
- [ ] Submit quote request works
- [ ] Quote request status is `submitted`
- [ ] Quote image uploads to R2
- [ ] Recent dashboard activity shows submitted records

---

## 4. Business Owner Flow

Login as:

`demo.owner@example.com`

- [ ] `/dashboard` redirects to `/owner/dashboard`
- [ ] Owner dashboard loads
- [ ] Create business profile works
- [ ] New business status is `pending_review`
- [ ] New business verification is `unverified`
- [ ] Owner membership row is created
- [ ] Logo uploads to R2
- [ ] Cover uploads to R2
- [ ] Edit business profile works
- [ ] Add contact works
- [ ] Contact type dropdown uses valid enum values
- [ ] Save business hours works
- [ ] Owner can see reviews for owned business
- [ ] Owner can see complaints for owned business
- [ ] Owner can see quote requests for owned business
- [ ] Owner can respond to quote request

---

## 5. Admin Flow

Login as:

`demo.admin@example.com`

- [ ] `/dashboard` redirects to `/admin/dashboard`
- [ ] Admin dashboard loads
- [ ] Users page loads
- [ ] User role update works
- [ ] Businesses page loads
- [ ] Approve business works
- [ ] Verify business works
- [ ] Admin rating saves
- [ ] Trust score saves
- [ ] Review moderation page loads
- [ ] Approve review works
- [ ] Approved review appears publicly
- [ ] Complaint moderation page loads
- [ ] Publish complaint works
- [ ] Resolve complaint works
- [ ] Public complaint appears on business page
- [ ] `moderation_actions` rows are created for admin actions

---

## 6. Mobile QA

- [ ] Homepage mobile layout works
- [ ] Directory filters are usable on mobile
- [ ] Business detail page is readable on mobile
- [ ] User dashboard heading does not overflow
- [ ] Owner dashboard heading does not overflow
- [ ] Admin dashboard heading does not overflow
- [ ] Dashboard nav scrolls horizontally on small screens

---

## 7. Client Demo Flow

Recommended demo order:

1. Public homepage
2. Public directory search
3. Public business detail page
4. User login
5. Submit review with image
6. Submit complaint with image
7. Submit quote with image
8. Owner login
9. Owner sees quote request
10. Owner responds to quote
11. Admin login
12. Admin approves review
13. Admin publishes/resolves complaint
14. Admin approves/verifies business
15. Return to public business page and show updated trust data
