# Recipe Vault - V1 Spec

## 1. Muc tieu

Build mot web app ca nhan de luu recipe nhin thay tren Facebook Reels, YouTube Shorts, TikTok, Instagram, hoac cac video ngan khac.

App uu tien:

- Dung tot tren dien thoai.
- De deploy va chi phi thap.
- Luu nhanh, don gian, khong over-engineering.
- Khong luu video hay file media trong database/storage.

## 2. Stack

- Framework: Next.js
- Language: TypeScript
- UI: Tailwind CSS + shadcn/ui
- Database: Supabase Postgres
- Access control: 1 app password duy nhat
- Deploy: Vercel Hobby

## 3. Scope V1

V1 chi gom:

- Mo app bang app password
- Them recipe
- Xem danh sach recipe
- Tim kiem theo title/note
- Loc theo tags
- Xem chi tiet recipe
- Sua recipe
- Xoa recipe
- Mo link goc

Khong lam trong V1:

- Tai hoac scrape video
- AI summary
- Upload video hoac anh
- Nutrition calculation
- Multi-user sharing
- Tach bang ingredients/steps rieng
- Them cac field nhu difficulty, cook_time, status

## 4. Data duoc luu

Chi luu:

- `title`
- `source_url`
- `note`
- `tags`
- `created_at`
- `updated_at`

Khong luu:

- video file
- image binary
- platform column

Ghi chu:

- `platform` se duoc suy ra tu `source_url` neu can hien thi o UI.
- `note` la text tu do, user co the tu viet ingredients, steps, tips trong cung mot o.

## 5. Database schema

Dung 1 bang duy nhat: `recipes`

```sql
create table recipes (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  source_url text not null,
  note text,
  tags text[] not null default '{}',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (source_url),
  check (btrim(title) <> ''),
  check (btrim(source_url) <> '')
);

create index recipes_created_idx
on recipes (created_at desc);

create index recipes_tags_idx
on recipes using gin (tags);

create index recipes_source_url_idx
on recipes (source_url);
```

Quy uoc du lieu:

- `title`: bat buoc, trim truoc khi luu
- `source_url`: bat buoc, trim truoc khi luu, phai la URL hop le
- `note`: tuy chon
- `tags`: tuy chon, luu dang mang text
- `tags` duoc normalize truoc khi luu:
  - trim
  - lowercase
  - bo item rong
  - bo trung

Khong can them full-text search index trong V1.

## 6. Truy cap app

Khong dung user auth.

App chi co 1 nguoi dung, nen V1 dung `APP_PASSWORD`:

- User vao app se nhap 1 password duy nhat
- Password dung de mo app, khong co signup/login theo user
- Password dung de tao session cookie
- Neu chua qua man hinh nay thi khong duoc vao cac route chinh

Quy tac ky thuat:

- Tat ca query DB di qua server side code
- Khong query Supabase truc tiep tu browser
- Dung Supabase server client voi service role key o server
- Khong expose service role key ra client
- Middleware check session cookie de chan route

## 7. Access flow

Yeu cau:

- Neu chua co session hop le thi redirect ve `/unlock`
- Nhap dung `APP_PASSWORD` thi vao `/recipes`
- Co nut `Lock app` de xoa session va quay ve `/unlock`

## 8. Data model

```ts
export type Recipe = {
  id: string;
  title: string;
  source_url: string;
  note: string | null;
  tags: string[];
  created_at: string;
  updated_at: string;
};
```

## 9. Pages

### `/login`

- Khong dung

### `/recipes`

- Trang chinh sau khi mo app
- Hien danh sach recipe
- Co search box
- Co tag filter
- Co nut them recipe

### `/recipes/new`

- Form tao recipe moi

### `/recipes/[id]`

- Xem chi tiet recipe
- Co nut mo source URL
- Co nut edit
- Co nut delete

### `/recipes/[id]/edit`

- Form sua recipe

### `/unlock`

- Nhap app password
- Tao session neu password dung

## 10. Form recipe

Form tao/sua recipe gom:

- Title
- Source URL
- Note
- Tags
- Save

Quy tac UI:

- `Title`: input 1 dong
- `Source URL`: input 1 dong
- `Note`: textarea
- `Tags`: 1 input text, user nhap bang dau phay

Vi du tags input:

```txt
breakfast, chicken, healthy, quick
```

Khi save:

- Parse tags theo dau phay
- Trim + lowercase + deduplicate

## 11. List, search, filter

Danh sach recipe hien:

- Title
- Source URL
- Note preview
- Tags
- Created date

Sort mac dinh:

```txt
created_at desc
```

Search:

- Search theo `title` va `note`
- Dung `ilike`
- Search va tag filter co the dung cung luc

Tag filter:

- V1 chi filter 1 tag tai 1 thoi diem

Pagination:

- 20 recipe moi page
- Sort `created_at desc`
- Dung pagination thuong voi `page` + `limit`

## 12. Hanh vi chinh

### Add recipe

- User nhap form va bam Save
- Neu hop le thi tao record moi
- Save thanh cong thi redirect ve `/recipes/[id]`

### Edit recipe

- User sua `title`, `source_url`, `note`, `tags`
- Save thanh cong thi cap nhat `updated_at`
- Sau khi save redirect ve `/recipes/[id]`

### Delete recipe

- Co confirm dialog truoc khi xoa
- Xoa thanh cong thi redirect ve `/recipes`

### Open source URL

- Mo `source_url` trong tab moi

## 13. Export

Khong co trong V1.

## 14. UX

App uu tien mobile-first:

- Form ngan, de bam
- Nut Save ro rang
- Nut Open source de thay
- Search dat o dau trang list
- Tags hien thi dang chip
- Layout don gian, khong dashboard phuc tap
- Ho tro 2 ngon ngu UI: EN va VI
- Hien thi thoi gian theo local time cua browser
- Support chinh cho Chrome desktop va Chrome tren Android

## 15. Folder structure de xuat

```txt
recipe-vault/
  app/
    unlock/
      page.tsx
    recipes/
      page.tsx
      new/
        page.tsx
      [id]/
        page.tsx
        edit/
          page.tsx

  components/
    recipe-card.tsx
    recipe-form.tsx
    tag-filter.tsx
    search-box.tsx
    confirm-delete-dialog.tsx

  lib/
    auth.ts
    supabase/
    types.ts
    recipes.ts

  sql/
    schema.sql

  README.md
```

## 16. Acceptance criteria

V1 duoc xem la xong khi:

- User vao app bang `APP_PASSWORD` duoc
- Route chinh bi chan neu chua unlock
- User co the them, sua, xoa recipe
- User co the tim theo keyword trong `title`/`note`
- User co the loc theo 1 tag
- User co the xem danh sach theo pagination 20 item/page
- User co the mo link goc cua recipe
- App dung on tren mobile browser
