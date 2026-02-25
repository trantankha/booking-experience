# LocalGems System Documentation

**A high-performance, emotionally engaging platform for booking local experiences**

---

## 1. Project Overview

### Basic Information

- **Name:** LocalGems (Local Experience Platform)
- **Type:** E-commerce / Travel Tech / Content Platform
- **Goal:** A high-performance, emotionally engaging platform for booking local experiences (tours, workshops, culture immersion).
- **Target Audience:** International & Domestic travelers
- **Key Attributes:** 
  - High-quality visuals
  - Storytelling-driven UI
  - Seamless booking flow
  - Multi-language support (i18n)

---

## 2. Tech Stack & Versions

### Frontend (Client)

| Component | Technology | Details |
|-----------|-----------|---------|
| **Framework** | Next.js 16+ | App Router |
| **Language** | TypeScript | Strict mode |
| **Styling** | Tailwind CSS, Shadcn/UI | Components & Utilities |
| **Animations** | Framer Motion | Animations & Transitions |
| **State Management** | Zustand | Global store |
| **Server State** | React Query | Data fetching & caching |
| **Internationalization** | next-intl | Routing strategy: `/[locale]/...` |
| **Forms** | React Hook Form + Zod | Validation & Form handling |
| **Icons** | Lucide React | Icon library |

### Backend (Server)

| Component | Technology | Details |
|-----------|-----------|---------|
| **Framework** | FastAPI | Python 3.11+ |
| **Architecture** | Modular Monolith | Self-contained modules |
| **Database** | PostgreSQL | Primary data store |
| **Caching & Session** | Redis | High-performance caching |
| **ORM** | SQLAlchemy (Async) | Object-relational mapping |
| **Migrations** | Alembic | Database version control |
| **Validation** | Pydantic v2 | Data validation |
| **Task Queue** | Celery / ARQ | Emails, image processing |

### Infrastructure

| Component | Technology |
|-----------|-----------|
| **Containerization** | Docker & Docker Compose |
| **Media Storage** | Cloudinary or AWS S3 |
| **Delivery** | Optimized image/video delivery |

---

## 3. Architecture & File Structure Rules

### Backend (/backend) - Modular Architecture

**Core Rule:** Each module must be self-contained. Do not import across modules unless via shared interfaces or events.

```
backend/app/
├── modules/
│   ├── [module_name]/           # e.g., auth, experience, booking
│   │   ├── router.py            # API Endpoints
│   │   ├── services.py          # Business Logic
│   │   ├── models.py            # DB Models (SQLAlchemy)
│   │   ├── schemas.py           # Pydantic Models (Req/Res)
│   │   └── dependencies.py      # Module-specific dependencies
├── core/                        # Config, Security, Database Base
├── shared/                      # Utils, Common Exceptions
└── main.py                      # App entry point
```

### Frontend (/frontend) - Feature-based Architecture

**Core Rule:** Group files by feature, not by type. Shared UI components go to `src/components`.

```
frontend/src/
├── app/[locale]/                # Next.js Routes
├── features/
│   ├── [feature_name]/          # e.g., auth, experience-listing, checkout
│   │   ├── components/          # Feature-specific UI components
│   │   ├── hooks/               # Logic hooks
│   │   ├── api/                 # API calls
│   │   └── types/               # TypeScript Interfaces
├── components/
│   └── ui/                      # Shadcn/UI generic components
└── lib/                         # Utils, Axios config
```

---

## 4. Database Schema Strategy

### Key Requirement
Multi-language support must be robust and efficient.

### Core Tables Design

#### **Users**
- `id` (Primary Key)
- `email` (Unique)
- `hashed_password`
- `role` (enum: user, admin, creator)
- `avatar_url`
- Timestamps: `created_at`, `updated_at`

#### **Experiences**
- `id` (Primary Key)
- `slug` (Unique, URL-friendly)
- `base_price` (Decimal)
- `duration` (Minutes)
- `location_id` (Foreign Key)
- `is_active` (Boolean)
- Timestamps: `created_at`, `updated_at`

#### **ExperienceTranslations**
- `id` (Primary Key)
- `experience_id` (Foreign Key)
- `lang_code` (e.g., 'en', 'vi')
- `title`
- `description`
- `story_content` (HTML/Markdown - storytelling-driven)
- Unique constraint: `(experience_id, lang_code)`

#### **Bookings**
- `id` (Primary Key)
- `user_id` (Foreign Key)
- `experience_id` (Foreign Key)
- `slot_time` (DateTime)
- `status` (enum: pending, confirmed, cancelled)
- `total_price` (Decimal)
- `currency` (e.g., 'USD', 'VND')
- Timestamps: `created_at`, `updated_at`

#### **Media**
- `id` (Primary Key)
- `entity_id` (Foreign Key - polymorphic)
- `entity_type` (e.g., 'experience', 'review')
- `url` (Cloud storage URL)
- `type` (enum: 'image', 'video')
- `order` (Display order)
- Timestamps: `created_at`

---

## 5. Coding Standards & Guidelines

### General Principles

- **DRY (Don't Repeat Yourself):** Extract common logic to `shared/` or `lib/`.
- **Comments:** Use Docstrings for complex logic. **Explain "Why", not "What".**
- **Naming:** Use descriptive, self-documenting names.
- **Error Handling:** Fail fast and provide clear error messages.

### Backend (FastAPI)

#### Async Operations
- Use `async`/`await` for all DB and I/O operations.
- Never block the event loop.

#### Standardized JSON Response
Always wrap API responses in a consistent structure:

```json
{
  "data": { ... },
  "meta": { 
    "status": "success",
    "timestamp": "2026-02-16T10:00:00Z"
  },
  "message": "Operation successful"
}
```

#### Error Handling
- Use custom Exception classes mapped to HTTP Status codes in `core/exceptions.py`.
- Include error code, message, and context.

#### Type Hints
- Use explicit type hints for all function parameters and return values.
- Example:
  ```python
  async def get_experience(
      experience_id: int,
      locale: str = "en"
  ) -> ExperienceSchema:
      ...
  ```

### Frontend (Next.js)

#### Server Components
- Use Server Components by default.
- Only use `'use client'` when interactivity is needed (hooks, event handlers).

#### Performance Optimization
- **Image Component:** Use `<Image />` from `next/image` strictly (never `<img>`).
- **Loading States:** Implement Skeleton loaders for all async data fetching.
- **Code Splitting:** Lazy-load components that appear below the fold.

#### UI/UX - Emotional Design Philosophy

**Visual Hierarchy:**
- Use generous whitespace and clear visual separation.
- Create breathing room for content.

**Typography:**
- **Headings:** Serif fonts (emotional, storytelling feel).
- **Body/UI:** Sans-serif fonts (clean, readable).

**Micro-interactions:**
- Hover effects on cards and interactive elements.
- Smooth transitions between pages (Framer Motion).
- Loading animations that delight, not distract.

**Mobile Responsiveness:**
- Design mobile-first.
- Test on various screen sizes.
- Touch-friendly tap targets (minimum 44x44px).

---

## 6. Critical Workflows (Business Logic)

### A. Booking Flow (Concurrency Safe)

**Step-by-step process:**

1. **User Selection**
   - User selects Date & Time on frontend
   - Frontend calls: `GET /experiences/{id}/availability`
   - Backend returns available slots

2. **Booking Initiation**
   - User clicks "Book"
   - Frontend calls: `POST /bookings/init`
   - **Backend Transaction Process:**
     - Start DB transaction
     - Lock the specific slot row (SQL: `FOR UPDATE`)
     - Check remaining capacity
     - Create Booking record with status `PENDING`
     - Commit transaction
     - Return `payment_url` or `qr_code`

3. **Payment Processing**
   - User completes payment via gateway
   - Payment Gateway triggers: `POST /webhooks/payment`
   - **Backend updates:**
     - Update Booking status to `CONFIRMED`
     - Send confirmation email (via Celery/ARQ)
     - Increment experience booking count
     - Trigger Social Share prompt on frontend

4. **Confirmation**
   - User receives booking confirmation
   - Can view on dashboard
   - Share option available

**Concurrency Considerations:**
- Use row-level locking (`FOR UPDATE`) to prevent double-booking.
- Implement optimistic locking as fallback.
- Validate capacity on every booking attempt.

### B. Internationalization (i18n)

**Frontend Implementation:**

1. Detect user locale (cookies, browser settings, URL)
2. Redirect to `/[locale]/...` (e.g., `/en/experiences`, `/vi/experiences`)
3. Load translations via next-intl
4. Language switcher updates locale in URL

**Backend Implementation:**

1. Read `Accept-Language` header from request
2. Parse preferred language code (e.g., 'en', 'vi')
3. Query `ExperienceTranslations` table for matching `lang_code`
4. Return localized content in API response
5. Fallback to default language (e.g., 'en') if translation unavailable

**Database Strategy:**
- All content stored in `*_translations` tables
- Link primary entity to translations via foreign key
- Ensure every translation pair has both required languages

---

## 7. Instructions for AI Assistant

When receiving task assignments, follow these guidelines:

### Creating New Files
- **Always check the folder structure rules first** (see Section 3).
- Place backend logic in appropriate module following modular architecture.
- Place frontend components in feature folders, not in a flat structure.

### Writing API Endpoints
1. **Define Pydantic schema first** (Request/Response models in `schemas.py`).
2. Write business logic in `services.py`.
3. Implement endpoint in `router.py`.
4. Use custom exceptions for error handling.
5. Return standardized JSON response format.

### Writing UI Components
1. **Prioritize mobile responsiveness** - design mobile-first.
2. Establish clear **visual hierarchy** using whitespace and typography.
3. Implement **Skeleton loaders** for all async data fetching.
4. Use **Framer Motion** for smooth micro-interactions.
5. Ensure **accessibility** (ARIA labels, semantic HTML).

### Security Best Practices
- **Never hardcode API keys** - use environment variables (`.env` files).
- Validate all user inputs on backend.
- Use HTTPS for all external communications.
- Implement CORS correctly.
- Hash passwords with secure algorithms (bcrypt).
- Validate JWT tokens on protected endpoints.

### Testing
- Write unit tests for business logic (services).
- Write integration tests for API endpoints.
- Test responsive design on multiple screen sizes.
- Test loading and error states.

### Documentation
- Document complex business logic with docstrings.
- Include examples in API endpoint comments.
- Keep this document updated when architecture changes.

---

## Additional Notes

- **Performance:** Prioritize fast load times and smooth interactions.
- **Scalability:** Design database schema and backend architecture to handle growth.
- **User Experience:** Focus on emotional engagement and storytelling.
- **Maintenance:** Keep code modular and well-documented for long-term maintenance.

---

**Last Updated:** February 16, 2026  
**Version:** 1.0
