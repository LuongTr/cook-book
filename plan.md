# Recipe Vault - Implementation Plan

## 1. Muc tieu cua plan

Tai lieu nay chia nho viec implement Recipe Vault V1 thanh cac phase ro rang, co thu tu build, file du kien, tieu chi hoan thanh va cac diem can verify.

Muc tieu:

- Build duoc san pham chay thuc te theo `spec.md`
- Giam rework do kien truc va routing
- Giu setup don gian cho `Next.js + Supabase + Vercel`

## 2. Nguyen tac implementation

- Server-first: moi truy cap Supabase di qua server-side code
- Khong expose service role key ra browser
- App chi co 1 nguoi dung, dung `APP_PASSWORD` thay cho user auth
- Mobile-first trong layout va form
- V1 uu tien hoan thanh CRUD on dinh, khong them tinh nang ngoai scope

## 3. Kien truc de xuat

### Frontend

- `Next.js App Router`
- `Tailwind CSS`
- `shadcn/ui` cho button, input, textarea, dialog, pagination primitives neu can

### Backend trong app

- Dung `Server Actions` cho create, update, delete, unlock, lock
- Dung server-side helper functions de read data tu Supabase
- Dung `middleware.ts` de chan route khi chua unlock

### Database

- Supabase Postgres
- 1 bang `recipes`
- Dung service role key trong server environment

### Session gate

- `APP_PASSWORD` trong env
- User unlock app tai `/unlock`
- Neu dung password thi server tao signed session cookie
- Middleware check cookie de cho vao `/recipes`

### i18n

- UI dictionary don gian voi `en` va `vi`
- Luu language choice o cookie hoac localStorage
- V1 chi translate UI labels/messages

## 4. Bien moi truong can dung

Can tao file `.env.local` cho local va config tren Vercel:

```txt
NEXT_PUBLIC_APP_URL=
APP_PASSWORD=
APP_SESSION_SECRET=
SUPABASE_URL=
SUPABASE_SERVICE_ROLE_KEY=
```

Ghi chu:

- `APP_PASSWORD`: password mo app
- `APP_SESSION_SECRET`: key de ky/verify session cookie
- `SUPABASE_SERVICE_ROLE_KEY`: chi dung tren server
- `NEXT_PUBLIC_APP_URL`: dung khi can tao URL redirect/noi bo

## 5. Cau truc file du kien

```txt
app/
  layout.tsx
  page.tsx
  unlock/
    page.tsx
    actions.ts
  recipes/
    page.tsx
    loading.tsx
    new/
      page.tsx
      actions.ts
    [id]/
      page.tsx
      edit/
        page.tsx
        actions.ts

components/
  app-shell.tsx
  locale-switcher.tsx
  lock-button.tsx
  recipe-card.tsx
  recipe-form.tsx
  recipe-detail.tsx
  search-box.tsx
  tag-filter.tsx
  pagination-controls.tsx
  confirm-delete-dialog.tsx
  empty-state.tsx

lib/
  auth.ts
  session.ts
  locale.ts
  dictionaries.ts
  utils.ts
  validators.ts
  types.ts
  recipes.ts
  supabase/
    server.ts

sql/
  schema.sql
  policies.sql

middleware.ts
README.md
```

`policies.sql` co the de trong repo du khong dung RLS, de sau nay mo rong neu can.

## 6. Phase implementation

## Phase 0 - Project bootstrap

### Muc tieu

Tao khung app chay duoc tren local voi stack dung.

### Cong viec

- Tao project Next.js voi TypeScript va App Router
- Cai `tailwindcss`
- Cai `shadcn/ui`
- Cai `@supabase/supabase-js`
- Cai thu vien validate form neu can, uu tien `zod`
- Tao base layout, font, theme, globals

### File chinh

- `package.json`
- `app/layout.tsx`
- `app/page.tsx`
- `app/globals.css`
- `components/ui/*`

### Done khi

- `npm run dev` chay duoc
- App mo duoc tren browser
- Styling co san cho mobile

## Phase 1 - Database va data contracts

### Muc tieu

Chot schema va helper data de cac phase sau dung chung.

### Cong viec

- Tao `sql/schema.sql` tu schema trong spec
- Them SQL de auto update `updated_at`
- Chay schema len Supabase
- Dinh nghia TypeScript type cho `Recipe`
- Tao data helper layer:
  - `listRecipes`
  - `getRecipeById`
  - `createRecipe`
  - `updateRecipe`
  - `deleteRecipe`
  - `getDistinctTags`

### Chi tiet ky thuat nen chot

- `updated_at` dung trigger:

```sql
create or replace function set_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

create trigger recipes_set_updated_at
before update on recipes
for each row
execute function set_updated_at();
```

- Search query:
  - `title ilike`
  - `note ilike`
- Filter tag:
  - `tags @> array[?]::text[]`
- Pagination:
  - `range(from, to)` theo `page` va `limit = 20`

### File chinh

- `sql/schema.sql`
- `lib/types.ts`
- `lib/validators.ts`
- `lib/recipes.ts`
- `lib/supabase/server.ts`

### Done khi

- Tao/sua/xoa/read record bang script test tay duoc
- Query list co search, filter, page hoat dong

## Phase 2 - Access gate bang APP_PASSWORD

### Muc tieu

Chan toan bo app bang 1 password duy nhat ma khong can auth user-level.

### Cong viec

- Tao trang `/unlock`
- Tao form nhap password
- Viet server action `unlockApp`
- So sanh password voi `APP_PASSWORD`
- Tao session cookie ky bang `APP_SESSION_SECRET`
- Tao nut `Lock app` de xoa session
- Viet `middleware.ts`:
  - Neu chua unlock thi redirect ve `/unlock`
  - Neu da unlock roi ma vao `/unlock` thi redirect ve `/recipes`

### De xuat session implementation

- Cookie httpOnly
- `sameSite=lax`
- `secure=true` khi production
- Co `maxAge`, vi du `30 days`

### File chinh

- `app/unlock/page.tsx`
- `app/unlock/actions.ts`
- `lib/auth.ts`
- `lib/session.ts`
- `middleware.ts`
- `components/lock-button.tsx`

### Done khi

- Chua unlock vao `/recipes` bi redirect
- Nhap dung password vao duoc app
- Lock app xong khong vao duoc route protected

## Phase 3 - Shell, navigation, locale

### Muc tieu

Dung khung UI chung va nen i18n toi thieu de cac page sau lap vao.

### Cong viec

- Tao `AppShell` chung
- Header co:
  - ten app
  - nut chuyen ngon ngu `EN/VI`
  - nut `Lock app`
- Tao locale dictionary
- Tao helper lay locale hien tai
- Luu locale choice vao cookie hoac localStorage

### File chinh

- `components/app-shell.tsx`
- `components/locale-switcher.tsx`
- `lib/locale.ts`
- `lib/dictionaries.ts`

### Done khi

- Moi page protected co shell thong nhat
- Doi ngon ngu UI hoat dong

## Phase 4 - Recipe form va validation

### Muc tieu

Co form dung chung cho create/edit, validation ro rang, UX gon tren mobile.

### Cong viec

- Tao `recipe-form.tsx`
- Tao schema validate:
  - `title`: required, max 200
  - `source_url`: required, URL, max 2000
  - `note`: optional, max 10000
  - `tags`: text input, parse bang dau phay
- Tao helper normalize tags:
  - split comma
  - trim
  - lowercase
  - remove empty
  - deduplicate
- Hien thi field errors ro rang
- Disable submit trong luc dang save

### File chinh

- `components/recipe-form.tsx`
- `lib/validators.ts`
- `lib/utils.ts`

### Done khi

- Form tao/sua dung chung duoc
- Validation chay dung
- Tag parsing dung theo spec

## Phase 5 - Create recipe

### Muc tieu

Hoan thanh luong tao recipe moi.

### Cong viec

- Tao page `/recipes/new`
- Noi form voi server action `createRecipeAction`
- Xu ly duplicate `source_url`
- Redirect ve `/recipes/[id]` sau khi tao thanh cong
- Hien loi neu save that bai

### File chinh

- `app/recipes/new/page.tsx`
- `app/recipes/new/actions.ts`

### Done khi

- Tao recipe moi thanh cong
- Duplicate URL hien message hop ly
- Redirect dung

## Phase 6 - Recipe list, search, filter, pagination

### Muc tieu

Trang list la man hinh chinh, phai dung on va nhanh tren mobile.

### Cong viec

- Tao page `/recipes`
- Load danh sach theo `created_at desc`
- Search bang query param `q`
- Filter 1 tag bang query param `tag`
- Pagination bang query param `page`
- Hien thi:
  - title
  - source_url
  - note preview
  - tags
  - created date local
- Tao UI:
  - `search-box`
  - `tag-filter`
  - `pagination-controls`
  - `recipe-card`
  - `empty-state`

### De xuat UI behavior

- Search submit bang form GET
- Khong can debounce o V1
- Co nut clear search
- Co nut clear tag
- Note preview cat ngan, vi du 2-3 dong

### DB va query

- `limit = 20`
- `offset = (page - 1) * 20`
- Query tags distinct tu toan bo bang de render filter options

### File chinh

- `app/recipes/page.tsx`
- `components/recipe-card.tsx`
- `components/search-box.tsx`
- `components/tag-filter.tsx`
- `components/pagination-controls.tsx`
- `components/empty-state.tsx`

### Done khi

- Search hoat dong
- Filter 1 tag hoat dong
- Page 1, 2, 3 chay dung
- Empty state ro rang

## Phase 7 - Recipe detail

### Muc tieu

Co trang xem 1 recipe day du, de doc note va mo source URL.

### Cong viec

- Tao page `/recipes/[id]`
- Load 1 recipe theo `id`
- Render:
  - title
  - source_url
  - tags
  - note plain text
  - created_at
  - updated_at
- Co action:
  - open source
  - edit
  - delete

### Rule hien thi

- `note` render plain text
- Giu line breaks
- Khong markdown

### File chinh

- `app/recipes/[id]/page.tsx`
- `components/recipe-detail.tsx`

### Done khi

- Detail page doc duoc tren mobile
- Link source mo dung tab moi

## Phase 8 - Edit recipe

### Muc tieu

Co luong sua recipe dung lai form chung.

### Cong viec

- Tao page `/recipes/[id]/edit`
- Prefill data vao form
- Noi voi server action `updateRecipeAction`
- Redirect ve detail sau khi save
- Hien loi duplicate `source_url` neu co

### File chinh

- `app/recipes/[id]/edit/page.tsx`
- `app/recipes/[id]/edit/actions.ts`

### Done khi

- Sua recipe thanh cong
- `updated_at` thay doi sau khi sua

## Phase 9 - Delete recipe

### Muc tieu

Co xoa recipe an toan va ro rang.

### Cong viec

- Tao `confirm-delete-dialog`
- Noi voi server action `deleteRecipeAction`
- Delete xong redirect ve `/recipes`
- Neu loi thi thong bao va dung o detail page

### File chinh

- `components/confirm-delete-dialog.tsx`
- `app/recipes/[id]/actions.ts` hoac dung chung action trong page detail

### Done khi

- Dialog confirm hoat dong
- Xoa xong quay ve list

## Phase 10 - UX polish cho mobile

### Muc tieu

Lam giao dien gon, de bam, khong bi roi tren Android Chrome.

### Cong viec

- Kiem tra spacing, font size, hit area button
- Giu actions quan trong o vi tri de bam
- Tinh lai long note va cards tren mobile
- Hien loading state va empty state
- Hien success/error message ngan gon

### Danh sach can check

- `/unlock`
- `/recipes`
- `/recipes/new`
- `/recipes/[id]`
- `/recipes/[id]/edit`

### Done khi

- Khong co trang nao vo layout tren mobile width pho bien

## Phase 11 - Hardening va edge cases

### Muc tieu

Dong cac khe ho can thiet truoc khi deploy.

### Cong viec

- Xu ly record khong ton tai cho `[id]`
- Xu ly `page` khong hop le
- Xu ly `tag` rong
- Xu ly `q` rong
- Xu ly duplicate URL
- Xu ly Supabase/network error
- Bao dam route protected khong bi bypass bang URL truc tiep

### Done khi

- Loi duoc hien o dang co the hieu
- App khong crash voi input xau

## Phase 12 - Deploy va runbook

### Muc tieu

Deploy len Vercel va co huong dan van hanh co ban.

### Cong viec

- Tao project tren Vercel
- Set env vars:
  - `APP_PASSWORD`
  - `APP_SESSION_SECRET`
  - `SUPABASE_URL`
  - `SUPABASE_SERVICE_ROLE_KEY`
  - `NEXT_PUBLIC_APP_URL`
- Connect GitHub repo
- Chay production deploy
- Test unlock, CRUD, search, filter, pagination tren URL public
- Viet `README.md`

### README nen co

- Cach chay local
- Cach set env vars
- Cach apply SQL schema
- Cach deploy Vercel
- Cac gioi han cua V1

### Done khi

- URL public dung duoc
- Sau deploy van CRUD duoc voi DB that

## 7. Thu tu implementation khuyen nghi

Lam theo thu tu nay de it quay lai sua:

1. Bootstrap project
2. Schema SQL + Supabase server helper
3. Session gate `/unlock` + middleware
4. Shell + locale
5. Form + validation
6. Create recipe
7. List/search/filter/pagination
8. Detail page
9. Edit
10. Delete
11. Mobile polish
12. Deploy

## 8. Query design de implement

### List recipes

Input:

- `page`
- `q`
- `tag`

Logic:

- sort `created_at desc`
- limit `20`
- offset theo page
- neu co `q` thi filter `title` hoac `note`
- neu co `tag` thi filter `tags @> array[tag]`

Output:

- items
- totalCount
- currentPage
- pageSize

### Get distinct tags

Muc tieu:

- render dropdown/filter chips cho tag

Huong lam:

- co the dung SQL `unnest(tags)`
- sort alphabetically

### Create recipe

Input:

- `title`
- `source_url`
- `note`
- `tags`

Logic:

- validate
- normalize
- insert

### Update recipe

Logic:

- validate
- normalize
- update theo `id`

### Delete recipe

Logic:

- delete theo `id`

## 9. Validation va messages de xuat

### Validation messages

- Missing title: `Title is required`
- Invalid URL: `Source URL is invalid`
- Duplicate URL: `This recipe is already saved`
- Save failed: `Unable to save recipe`
- Delete failed: `Unable to delete recipe`
- Wrong app password: `Incorrect password`

Can co dictionary EN/VI cho toan bo message nay.

## 10. Testing checklist

## Functional

- Unlock dung password vao duoc app
- Sai password thi khong vao duoc
- Tao recipe moi thanh cong
- Khong tao duoc recipe duplicate URL
- List hien dung sort moi nhat truoc
- Search theo title chay
- Search theo note chay
- Filter 1 tag chay
- Search + tag filter cung luc chay
- Pagination qua trang 2 chay
- Edit recipe cap nhat dung
- Delete recipe xoa dung
- Open source mo dung link

## UI

- Form de nhap tren Android Chrome
- Note xuong dong dung
- Tag chips khong vo layout
- Header khong bi chong len nhau o mobile

## Security/co ban

- Khong co route protected nao vao duoc khi chua unlock
- Service role key khong lo ra client bundle

## 11. Risks can chu y

- Dung service role key nghia la bat buoc moi query phai o server
- Neu middleware/session viet so sai, app co the vo hieu hoa lop chan
- Search `ilike` tren note lon co the cham neu du lieu rat nhieu, nhung V1 chap nhan duoc
- Distinct tags tu `unnest(tags)` can viet query can than de khong duplicate
- Vercel + Supabase free khong phai la SLA 24/7 that su

## 12. Optional sau V1

Khong lam ngay, chi ghi lai de sau nay neu can:

- Tu dong suy ra platform icon tu `source_url`
- Copy source URL button
- Luu recipe thumbnail URL neu co nguon metadata nhe
- Cursor pagination thay cho page/offset neu data lon
- Full-text search index
- Import/export
- Auth user-level neu sau nay khong con la app 1 nguoi dung
