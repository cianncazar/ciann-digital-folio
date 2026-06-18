# Ciann Digital Portfolio — System Architecture

## 1. Project Overview

Build a personal digital portfolio website for **Ciann Renel Cazar** based on the uploaded Figma direction.

The portfolio should be both:

1. A polished public portfolio website.
2. A private editable admin/input system where portfolio content can be added, edited, hidden, published, and reordered.

The uploaded Figma file appears to define a dark, tech-focused portfolio interface with:

- Black page background.
- Olive-green content panels.
- Bright neon yellow/green accents.
- Rounded navigation pills.
- Profile card layout with avatar/photo.
- Skills/tools icon row.
- Portfolio category navigation.
- Portfolio work cards.

The Figma file is incomplete, so the implementation should follow the available visual direction while filling missing flows using the architecture below.

---

## 2. Recommended Tech Stack

Use this stack:

```txt
Framework: Next.js
Language: TypeScript
Styling: Tailwind CSS
Database: Supabase Postgres
Authentication: Supabase Auth
File Storage: Supabase Storage
Deployment: Vercel
Forms: React Hook Form + Zod
UI Components: Custom components, with optional shadcn/ui for admin inputs
Content Editing: Markdown textarea or simple rich-text editor
```

### Why this stack

This portfolio requires an editable input/admin page. Because of that, a pure static site is not enough.

Next.js is recommended because it supports:

- Public pages.
- Admin-only pages.
- Server actions / API routes.
- Database reads and writes.
- Image handling.
- Vercel deployment.

Supabase is recommended because it provides:

- User authentication.
- Postgres database.
- Image/file storage.
- Row-level security.
- Beginner-friendly dashboard.

---

## 3. Core Product Requirements

### Public Website

The public website must include:

1. **About Me**
   - Name.
   - Headline.
   - Profile image/avatar.
   - Short introduction.
   - Tools and skills.
   - Resume link, optional.

2. **Portfolio / My Works**
   - Categorized works.
   - Categories must include:
     - UI/UX Design
     - Graphic Design
     - Game Development
     - Web Development
     - Other / Miscellaneous
   - Filterable project cards.
   - Featured projects.
   - Project detail pages.

3. **Contacts**
   - Email.
   - Social links.
   - Optional contact form.
   - Optional resume download.

### Admin/Input System

The private admin system must allow the owner to edit:

1. Profile/about content.
2. Portfolio projects.
3. Categories.
4. Skills/tools.
5. Contact links.
6. Uploaded images.
7. Draft/published state.
8. Featured project state.
9. Project ordering.

---

## 4. Application Routes

### Public Routes

```txt
/                         Home / About Me landing page
/about                    Full About Me page
/portfolio                Portfolio gallery with filters
/portfolio/[slug]         Individual project detail page
/contact                  Contact page
```

### Admin Routes

```txt
/admin/login              Admin login page
/admin                    Admin dashboard
/admin/profile            Edit About Me/Profile content
/admin/projects           Manage all portfolio projects
/admin/projects/new       Create new project
/admin/projects/[id]/edit Edit existing project
/admin/categories         Manage portfolio categories
/admin/skills             Manage tools and skills
/admin/media              Optional media manager
/admin/settings           Site settings and contact links
```

### Route Protection

All `/admin/*` routes except `/admin/login` must require authentication.

Unauthenticated users who visit admin pages should be redirected to:

```txt
/admin/login
```

---

## 5. Recommended Folder Structure

```txt
ciann-portfolio/
  app/
    layout.tsx
    page.tsx
    about/
      page.tsx
    portfolio/
      page.tsx
      [slug]/
        page.tsx
    contact/
      page.tsx
    admin/
      layout.tsx
      page.tsx
      login/
        page.tsx
      profile/
        page.tsx
      projects/
        page.tsx
        new/
          page.tsx
        [id]/
          edit/
            page.tsx
      categories/
        page.tsx
      skills/
        page.tsx
      settings/
        page.tsx

  components/
    public/
      SiteHeader.tsx
      SiteFooter.tsx
      HeroProfileCard.tsx
      AvatarBadge.tsx
      SkillIconRow.tsx
      CategoryTabs.tsx
      ProjectCard.tsx
      ProjectGrid.tsx
      ContactSection.tsx
      SectionShell.tsx
    admin/
      AdminSidebar.tsx
      AdminHeader.tsx
      ProjectForm.tsx
      ProfileForm.tsx
      CategoryForm.tsx
      SkillForm.tsx
      ImageUploader.tsx
      FormField.tsx
      ConfirmDialog.tsx
    ui/
      Button.tsx
      Input.tsx
      Textarea.tsx
      Select.tsx
      Badge.tsx
      Card.tsx
      Modal.tsx
      Tabs.tsx

  lib/
    supabase/
      client.ts
      server.ts
      middleware.ts
    validators/
      project.ts
      profile.ts
      category.ts
      skill.ts
    utils.ts
    constants.ts

  types/
    database.ts
    portfolio.ts

  public/
    images/
      profile/
      projects/
      icons/
    figma-assets/

  styles/
    globals.css

  middleware.ts
  tailwind.config.ts
  next.config.ts
  package.json
  .env.local.example
```

---

## 6. Database Architecture

Use Supabase Postgres.

### 6.1 `profiles`

Stores the portfolio owner’s public profile content.

```sql
create table profiles (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade,
  display_name text not null,
  headline text,
  short_bio text,
  full_bio text,
  profile_image_url text,
  avatar_image_url text,
  resume_url text,
  email text,
  phone text,
  location text,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);
```

### 6.2 `categories`

Stores project categories.

```sql
create table categories (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text unique not null,
  description text,
  sort_order int default 0,
  is_active boolean default true,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);
```

Initial categories:

```txt
UI/UX Design
Graphic Design
Game Development
Web Development
Others
```

### 6.3 `projects`

Stores portfolio projects.

```sql
create table projects (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  slug text unique not null,
  category_id uuid references categories(id) on delete set null,
  short_description text,
  content markdown,
  role text,
  tools text[],
  client_name text,
  project_year text,
  cover_image_url text,
  live_url text,
  github_url text,
  figma_url text,
  video_url text,
  is_featured boolean default false,
  is_published boolean default false,
  sort_order int default 0,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);
```

If Supabase does not support a `markdown` type in the project setup, use `text` for `content`.

### 6.4 `project_images`

Stores gallery images for each project.

```sql
create table project_images (
  id uuid primary key default gen_random_uuid(),
  project_id uuid references projects(id) on delete cascade,
  image_url text not null,
  alt_text text,
  caption text,
  sort_order int default 0,
  created_at timestamptz default now()
);
```

### 6.5 `skills`

Stores tools, software, programming languages, and design skills.

```sql
create table skills (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  type text not null default 'tool',
  icon_url text,
  color_hex text,
  sort_order int default 0,
  is_visible boolean default true,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);
```

Suggested skill types:

```txt
design
frontend
backend
game-development
software
tool
```

### 6.6 `social_links`

Stores public contact/social links.

```sql
create table social_links (
  id uuid primary key default gen_random_uuid(),
  label text not null,
  url text not null,
  icon_name text,
  sort_order int default 0,
  is_visible boolean default true,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);
```

### 6.7 `contact_messages` Optional

Only add this if the website will include a contact form that stores messages.

```sql
create table contact_messages (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  subject text,
  message text not null,
  is_read boolean default false,
  created_at timestamptz default now()
);
```

---

## 7. Supabase Security Requirements

Enable Row Level Security for all tables.

Public visitors should only be able to read published/visible content.

Admins should be able to insert, update, and delete content only when authenticated.

### Basic policy direction

```txt
profiles:
- Public can read selected profile content.
- Authenticated admin can update own profile.

categories:
- Public can read active categories.
- Authenticated admin can manage categories.

projects:
- Public can read projects where is_published = true.
- Authenticated admin can read/manage all projects.

project_images:
- Public can read images for published projects.
- Authenticated admin can manage images.

skills:
- Public can read skills where is_visible = true.
- Authenticated admin can manage skills.

social_links:
- Public can read links where is_visible = true.
- Authenticated admin can manage links.

contact_messages:
- Public can insert contact messages only.
- Admin can read and mark as read.
```

Never expose the Supabase service role key to the browser.

---

## 8. Storage Architecture

Create Supabase Storage buckets:

```txt
portfolio-public
portfolio-private
```

### `portfolio-public`

Use for:

- Profile image.
- Avatar image.
- Project cover images.
- Project gallery images.
- Skill/tool icons.

This bucket can be public-read.

### `portfolio-private`

Use only if private uploads are needed later.

This bucket should not be public-read.

Recommended public paths:

```txt
/profile/profile-photo.jpg
/profile/avatar.png
/projects/{project-slug}/cover.jpg
/projects/{project-slug}/gallery-01.jpg
/icons/figma.png
/icons/javascript.png
/icons/vue.png
/icons/photoshop.png
```

---

## 9. Public Website UI Structure

### 9.1 Header

Based on the Figma direction:

- Black page background.
- Compact top navigation.
- Rounded nav pills.
- Active nav item uses neon yellow/green.
- Avatar/head illustration on the right.

Navigation items:

```txt
About Me
Portfolio
Contacts
```

Optional:

```txt
Resume
```

### 9.2 Home / About Hero

Main content card:

- Olive-green panel.
- Small “Digital Portfolio” label.
- Large neon yellow name text: `CIANN RENEL CAZAR`.
- Profile photo on the left in rounded/arched frame.
- Short intro paragraph.
- Tools/skills icon row.
- CTA buttons:
  - View Portfolio
  - Contact Me
  - Download Resume, optional.

### 9.3 Portfolio Page

Required elements:

- Page title: `Portfolio` or `My Works`.
- Category filter tabs.
- Project grid or stacked cards.
- Cards should show:
  - Cover image.
  - Category badge.
  - Project title.
  - Short description.
  - Tools used.
  - View Project button.

### 9.4 Project Detail Page

Required sections:

1. Project hero.
2. Overview.
3. Role and responsibilities.
4. Tools used.
5. Process or design/development notes.
6. Gallery.
7. Links.
8. Back to portfolio.

### 9.5 Contact Page

Required elements:

- Email.
- Social links.
- Optional contact form.
- Optional availability status.
- Optional resume download.

---

## 10. Admin/Input Page Requirements

### 10.1 Admin Dashboard

Show summary cards:

```txt
Total Projects
Published Projects
Draft Projects
Featured Projects
Unread Contact Messages, optional
```

Quick actions:

```txt
Add New Project
Edit Profile
Manage Categories
Manage Skills
```

### 10.2 Project Input Form

Fields:

```txt
Title
Slug
Category
Short Description
Full Content / Case Study
Role
Tools Used
Client Name, optional
Project Year
Cover Image Upload
Gallery Images Upload
Live URL
GitHub URL
Figma URL
Video URL
Featured Toggle
Published Toggle
Sort Order
```

Required behavior:

- Auto-generate slug from title.
- Allow manual slug editing.
- Validate required fields.
- Show image preview after upload.
- Save as draft.
- Publish when ready.
- Allow delete with confirmation.

### 10.3 Profile Input Form

Fields:

```txt
Display Name
Headline
Short Bio
Full Bio
Profile Image
Avatar Image
Resume Upload/URL
Email
Phone
Location
```

### 10.4 Skills Input Form

Fields:

```txt
Skill Name
Skill Type
Icon Upload/URL
Color Hex
Sort Order
Visible Toggle
```

### 10.5 Category Input Form

Fields:

```txt
Category Name
Slug
Description
Sort Order
Active Toggle
```

---

## 11. Forms and Validation

Use React Hook Form + Zod.

Validation rules:

```txt
Project title: required
Project slug: required, lowercase, URL-safe, unique
Category: required
Short description: recommended max 180 characters
Content: optional for drafts, required for published projects
Cover image: recommended before publishing
Email: valid email format
URLs: valid URL format
Sort order: number
```

---

## 12. Content Editing Approach

Use a beginner-friendly editor first:

```txt
Option A: Markdown textarea + preview
```

This is recommended for version 1 because it is simple and reliable.

Possible future upgrade:

```txt
Option B: Rich text editor such as Tiptap
```

Do not add a complex editor in version 1 unless necessary.

---

## 13. Figma Asset Handling

The uploaded Figma includes visible assets such as:

- Cartoon avatar/head illustration.
- Profile photo.
- Tool/software icons including Figma, JavaScript, Vue, Photoshop, Illustrator, Bootstrap, Unity, C++, C#, Unreal Engine, HTML5.

Implementation instructions:

1. Export Figma assets into `/public/figma-assets`.
2. Rename assets into readable filenames.
3. Do not keep hash-only filenames in production.
4. Add alt text for every asset.
5. Use WebP where possible for large project images.

Suggested filenames:

```txt
/public/figma-assets/avatar-head.png
/public/figma-assets/profile-photo.jpg
/public/figma-assets/icon-figma.png
/public/figma-assets/icon-javascript.png
/public/figma-assets/icon-vue.png
/public/figma-assets/icon-photoshop.png
/public/figma-assets/icon-illustrator.png
/public/figma-assets/icon-bootstrap.png
/public/figma-assets/icon-unity.png
/public/figma-assets/icon-csharp.png
/public/figma-assets/icon-cplusplus.png
/public/figma-assets/icon-unreal.png
/public/figma-assets/icon-html5.png
```

---

## 14. Environment Variables

Create `.env.local.example`:

```env
NEXT_PUBLIC_SITE_URL=http://localhost:3000
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=

# Optional for contact email sending
RESEND_API_KEY=
CONTACT_TO_EMAIL=
```

Do not commit `.env.local`.

---

## 15. Vercel Deployment Requirements

Deployment target: **Vercel**.

Required steps:

1. Push the codebase to GitHub.
2. Import the repository in Vercel.
3. Add environment variables in Vercel Project Settings.
4. Connect Supabase project credentials.
5. Set the production domain.
6. Run build check before launch.

Expected commands:

```bash
npm install
npm run dev
npm run build
npm run lint
```

---

## 16. SEO Requirements

Each public page must include:

```txt
Title
Meta description
Open Graph title
Open Graph description
Open Graph image
Canonical URL
```

Suggested default metadata:

```txt
Title: Ciann Renel Cazar — Digital Portfolio
Description: Digital portfolio of Ciann Renel Cazar featuring UI/UX design, graphic design, game development, and web development works.
```

Project pages should generate metadata based on project title and description.

---

## 17. Accessibility Requirements

Minimum requirements:

- Use semantic HTML.
- Use proper heading hierarchy.
- Ensure keyboard navigation.
- Ensure focus states are visible.
- Add alt text to all images.
- Do not use color alone to communicate status.
- Ensure contrast is readable, especially neon yellow on dark backgrounds.
- Admin forms must have labels and validation messages.

---

## 18. Performance Requirements

- Optimize all images.
- Use responsive image sizes.
- Avoid unnecessary animation libraries.
- Keep initial JavaScript small.
- Lazy-load below-the-fold images.
- Use server-rendered public pages where possible.
- Avoid loading the admin bundle on public pages.

---

## 19. Version 1 Build Scope

Build this first:

```txt
Public:
- Home/About page
- Portfolio listing page
- Project detail page
- Contact page

Admin:
- Login
- Dashboard
- Edit profile
- Add/edit/delete projects
- Upload cover image
- Manage categories
- Manage skills
```

Do not build these yet unless requested:

```txt
- Blog system
- Comments
- Public user accounts
- Client portal
- E-commerce
- Analytics dashboard
- Complex animation engine
```

---

## 20. Claude Code Build Instructions

Use this instruction when starting implementation:

```txt
Read this entire architecture file before coding.
Build a Next.js + TypeScript + Tailwind CSS portfolio website with a Supabase-backed admin/input system.
Use the uploaded Figma design as the visual direction.
Preserve the dark, olive, and neon-yellow visual identity.
Implement the public portfolio pages and protected admin pages described in this document.
Use reusable components, clean folder structure, and validated forms.
Do not hard-code portfolio projects in the final version; store editable content in Supabase.
Use placeholder content only where the Figma or project content is incomplete, and mark all placeholders with TODO comments.
After coding, run npm install, npm run build, and fix all errors.
```

---

## 21. Acceptance Checklist

The project is complete when:

```txt
[ ] Public website matches the Figma visual direction.
[ ] About Me page works.
[ ] Portfolio page displays projects by category.
[ ] Project detail pages work using slugs.
[ ] Contact page works.
[ ] Admin login works.
[ ] Admin dashboard is protected.
[ ] Profile content can be edited.
[ ] Projects can be created, edited, deleted, drafted, and published.
[ ] Project images can be uploaded.
[ ] Categories can be managed.
[ ] Skills/tools can be managed.
[ ] Site builds successfully.
[ ] Site deploys to Vercel.
[ ] Environment variable instructions are included.
[ ] Missing Figma/content assets are clearly marked.
```
