# Client Demo Script — BBB-like Trust Directory

## Opening

“This is a production-style BBB-like demo with three working flows: public visitors, regular users, business owners, and admins. The demo is connected to Supabase Auth, Supabase PostgreSQL, RLS policies, and Cloudflare R2 image storage.”

---

## 1. Public Visitor Flow

Show:

- Homepage
- Directory page
- Search/filter
- Business detail page
- Approved reviews
- Public complaints
- Quote/review/complaint CTA buttons

Say:

“Visitors can search and view business trust information without creating an account. But actions like review, complaint, and quote request require login.”

---

## 2. Regular User Flow

Login as regular user.

Show:

- User dashboard
- Submit review with image
- Submit complaint with image
- Submit quote request with image
- Dashboard recent activity

Say:

“Regular users can submit reviews, complaints, and quote requests. Reviews and complaints are not public immediately. Admin moderation controls what appears publicly.”

---

## 3. Business Owner Flow

Login as business owner.

Show:

- Owner dashboard
- Create/edit business profile
- Logo/cover upload
- Contacts
- Hours
- Reviews/complaints/quotes for own business
- Respond to quote request

Say:

“Business owners can manage their own business profile and see only data related to their business.”

---

## 4. Admin Flow

Login as admin.

Show:

- Admin dashboard
- Users page
- Businesses page
- Approve/verify/rate business
- Review moderation
- Complaint moderation

Say:

“Admins control verification, ratings, review approval, complaint handling, and user roles.”

---

## 5. Close

“This demo proves the core architecture and real functionality. The final production version can now expand into deeper workflows, better analytics, notifications, payments, and more advanced moderation.”
