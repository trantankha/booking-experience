# LocalGems - Implementation Roadmap

**Comprehensive development and deployment strategy for the LocalGems platform**

**Last Updated:** February 16, 2026  
**Status:** Planning & Pre-Development

---

## Executive Summary

This roadmap outlines an **8-phase implementation strategy** spanning approximately **6-8 months** for a fully functional LocalGems platform. The approach follows a phased methodology with clear dependencies, allowing for incremental releases and MVP (Minimum Viable Product) deployment after Phase 3.

| Phase | Name | Duration | MVP | Priority |
|-------|------|----------|-----|----------|
| Phase 1 | Foundation & Infrastructure | 2 weeks | - | 🔴 Critical |
| Phase 2 | Backend Core & Database | 3 weeks | - | 🔴 Critical |
| Phase 3 | Frontend Foundation & Auth | 2 weeks | ✅ MVP v0.1 | 🔴 Critical |
| Phase 4 | Experience Management | 3 weeks | ✅ MVP v0.2 | 🟠 High |
| Phase 5 | Booking & Payment | 4 weeks | ✅ MVP v1.0 | 🔴 Critical |
| Phase 6 | Admin & Creator Portal | 3 weeks | ✅ MVP v1.5 | 🟠 High |
| Phase 7 | Advanced Features | 3 weeks | - | 🟡 Medium |
| Phase 8 | Optimization & Launch | 2 weeks | - | 🟡 Medium |

---

## Phase 1: Foundation & Infrastructure (Weeks 1-2)

### 🎯 Objectives
- Set up development and production environments
- Configure containerization
- Establish CI/CD pipelines
- Set up code repositories
- Create database infrastructure

### 📋 Deliverables

#### 1.1 Project Setup & Repositories
- [ ] Initialize Git repositories (backend & frontend)
- [ ] Create branch strategies (main, develop, feature branches)
- [ ] Set up GitHub Actions workflows for CI/CD
- [ ] Create environment configuration templates (.env.example)

#### 1.2 Docker & Container Setup
- [ ] Create Dockerfile for FastAPI backend
- [ ] Create Dockerfile for Next.js frontend
- [ ] Create docker-compose.yml for local development
- [ ] Create docker-compose.prod.yml for production
- Docker networking configured for backend, frontend, PostgreSQL, Redis

#### 1.3 Database Infrastructure
- [ ] PostgreSQL database setup (local & production)
- [ ] Redis instance for caching and sessions
- [ ] Database backup strategy defined
- [ ] User roles and permissions configured

#### 1.4 Development Environment
- [ ] Backend: Python 3.11+ environment with dependencies
- [ ] Frontend: Node.js environment with package.json
- [ ] IDE configurations (VS Code settings, extensions)
- [ ] Development documentation

#### 1.5 Monitoring & Logging
- [ ] Logging infrastructure setup (ELK stack or CloudWatch)
- [ ] Application performance monitoring (APM) configured
- [ ] Error tracking (Sentry or similar)

### 👥 Team Requirements
- DevOps Engineer (1 FTE)
- Backend Lead (0.5 FTE)
- Frontend Lead (0.5 FTE)

### 🔗 Dependencies
None (Foundation phase)

### ✅ Success Criteria
- [x] All team members can run `docker-compose up` and have working local environment
- [x] CI/CD pipeline successfully builds and tests code on push
- [x] Database can be initialized from migrations
- [x] Logging and monitoring systems operational

---

## Phase 2: Backend Core & Database (Weeks 3-5)

### 🎯 Objectives
- Implement database schema and migrations
- Build authentication & authorization system
- Create core FastAPI infrastructure
- Establish shared utilities and error handling

### 📋 Deliverables

#### 2.1 Database Schema & Migrations
- [ ] Create migration scripts (Alembic)
  - Users table with role-based access
  - Experiences & ExperienceTranslations
  - Bookings table with status tracking
  - Media (polymorphic relationships)
  - Additional tables: Locations, Reviews, Payments, Availability
- [ ] Create database indexes for performance
- [ ] Set up foreign key constraints
- [ ] Implement soft-delete pattern where needed

**SQL Files to Create:**
```
backend/alembic/versions/
├── 001_initial_schema.py
├── 002_create_experiences.py
├── 003_create_bookings.py
├── 004_create_media.py
└── 005_create_indexes.py
```

#### 2.2 Core FastAPI Infrastructure
- [ ] Application factory pattern setup
- [ ] Dependency injection system
- [ ] Request/response middleware
- [ ] CORS configuration
- [ ] Standard response wrapper implementation

```python
# core/responses.py
{
  "data": {...},
  "meta": {"status": "success", "timestamp": "ISO8601"},
  "message": "Human-readable message"
}
```

#### 2.3 Authentication Module (backend/app/modules/auth/)
- [ ] User registration endpoint: `POST /auth/register`
- [ ] User login endpoint: `POST /auth/login`
- [ ] JWT token generation and validation
- [ ] Refresh token mechanism
- [ ] Logout endpoint: `POST /auth/logout`
- [ ] Password hashing (bcrypt)
- [ ] Role-based access control (RBAC)

**Files:**
```
backend/app/modules/auth/
├── router.py
├── services.py
├── models.py
├── schemas.py
├── dependencies.py
└── utils.py (JWT, password hashing)
```

#### 2.4 Exception Handling System
- [ ] Custom exception classes
- [ ] HTTP status code mapping
- [ ] Exception middleware
- [ ] Error logging

```
backend/core/
├── exceptions.py
├── error_handlers.py
└── logger.py
```

#### 2.5 User Module (backend/app/modules/users/)
- [ ] Get current user: `GET /users/me`
- [ ] Update profile: `PUT /users/me`
- [ ] Upload avatar: `POST /users/me/avatar`
- [ ] User preferences (language, timezone)

### 👥 Team Requirements
- Senior Backend Developer (1 FTE)
- Backend Developer (1 FTE)
- Database Admin/DevOps (0.5 FTE)

### 🔗 Dependencies
- ✅ Phase 1 (Foundation)

### ✅ Success Criteria
- [x] All database migrations run without errors
- [x] Authentication endpoints tested and working
- [x] JWT tokens issued and validated correctly
- [x] Standard response wrapper applied to all endpoints
- [x] Postman/Insomnia collections created for testing
- [x] Unit tests for authentication logic (>80% coverage)

---

## Phase 3: Frontend Foundation & Authentication (Weeks 6-7)

### 🎯 Objectives
- Set up Next.js project structure
- Implement authentication UI
- Create layout and fundamental components
- Set up routing with locale support
- Establish state management

### 📋 Deliverables

#### 3.1 Next.js Project Setup
- [ ] Initialize Next.js 16+ with TypeScript
- [ ] Configure Tailwind CSS
- [ ] Install and configure Shadcn/UI components
- [ ] Set up Framer Motion for animations
- [ ] Configure next-intl for i18n

```
frontend/
├── src/
│   ├── app/
│   │   ├── [locale]/
│   │   │   ├── layout.tsx
│   │   │   ├── page.tsx
│   │   │   └── ...
│   │   └── api/ (optional route handlers)
│   ├── components/
│   │   └── ui/ (Shadcn components)
│   ├── features/
│   ├── lib/ (utils, axios setup)
│   └── types/
├── public/
├── next.config.ts
├── tsconfig.json
├── tailwind.config.ts
└── package.json
```

#### 3.2 State Management (Zustand & React Query)
- [ ] Zustand store setup
  - User authentication state
  - Language/locale state
  - UI state (theme, sidebar toggle, etc.)
- [ ] React Query configuration
  - API client setup (Axios with interceptors)
  - Query cache configuration
  - Error handling

**Files:**
```
frontend/src/lib/
├── store/
│   ├── auth.ts (Zustand auth store)
│   ├── ui.ts (Zustand UI state)
│   └── index.ts
├── api/
│   ├── axios.ts (Axios instance with interceptors)
│   ├── auth.ts (Auth API calls)
│   └── queryClient.ts
└── hooks/ (custom hooks)
```

#### 3.3 Authentication UI Components
- [ ] Login page: `/[locale]/login`
  - Email/password form
  - Form validation (React Hook Form + Zod)
  - Error message display
  - Loading state with spinner
  - Link to registration
  
- [ ] Registration page: `/[locale]/register`
  - Full form with validation
  - Terms & conditions checkbox
  - Password strength indicator
  
- [ ] Forgotten password pages
  - Request reset: `/[locale]/forgot-password`
  - Reset form: `/[locale]/reset-password/[token]`

**Files:**
```
frontend/src/features/auth/
├── components/
│   ├── LoginForm.tsx
│   ├── RegisterForm.tsx
│   ├── ForgotPasswordForm.tsx
│   └── PasswordResetForm.tsx
├── hooks/
│   ├── useLogin.ts
│   ├── useRegister.ts
│   └── useAuth.ts
├── api/
│   └── authApi.ts
├── types/
│   └── auth.types.ts
└── pages/ (moved into app/[locale]/)
```

#### 3.4 Layout & Navigation
- [ ] Root layout with locale detection
- [ ] Navigation bar with user menu
- [ ] Footer component
- [ ] Mobile-responsive drawer/hamburger menu
- [ ] Theme provider (light/dark mode)

#### 3.5 Routing with Localization (next-intl)
- [ ] Configure next-intl for `/[locale]/...` routes
- [ ] Language switcher component
- [ ] Automatic locale detection from browser/cookies
- [ ] Translation files structure:
  ```
  public/locales/
  ├── en/
  │   ├── common.json
  │   ├── auth.json
  │   └── ...
  └── vi/
      ├── common.json
      ├── auth.json
      └── ...
  ```

#### 3.6 Core Dashboard
- [ ] Protected dashboard route: `/[locale]/dashboard`
- [ ] User welcome message with avatar
- [ ] Quick action cards
- [ ] Skeleton loader for loading state

#### 3.7 Error Pages
- [ ] 404 Not Found page
- [ ] 500 Server Error page
- [ ] Error boundary component

### 👥 Team Requirements
- Senior Frontend Developer (1 FTE)
- Frontend Developer (1 FTE)

### 🔗 Dependencies
- ✅ Phase 1 (Foundation)
- ✅ Phase 2 (Backend Auth APIs)

### ✅ Success Criteria
- [x] Application runs on `http://localhost:3000`
- [x] Login/register flows work end-to-end
- [x] Locale switching works (English, Vietnamese)
- [x] Protected routes redirect to login when unauthenticated
- [x] JWT token persisted and refreshed automatically
- [x] Mobile responsive on all screen sizes (320px - 2560px)
- [x] Lighthouse score > 85

### 📦 MVP v0.1 Release
**What's included:** Basic authentication, locale support, user dashboard  
**What's NOT included:** Experience browsing, booking functionality

---

## Phase 4: Experience Management (Weeks 8-10)

### 🎯 Objectives
- Build experience listing and detail pages
- Create experience management for creators
- Implement media upload and management
- Set up search and filtering

### 📋 Deliverables

#### 4.1 Backend: Experience Module (backend/app/modules/experiences/)

**Endpoints:**
- [ ] `GET /experiences` - List all active experiences with filters, sorting, pagination
- [ ] `GET /experiences/{id}` - Get single experience with translations
- [ ] `GET /experiences/slug/{slug}` - Get by URL slug
- [ ] `POST /experiences` - Create (creator-only)
- [ ] `PUT /experiences/{id}` - Update (owner or admin)
- [ ] `DELETE /experiences/{id}` - Soft delete (owner or admin)
- [ ] `POST /experiences/{id}/images` - Upload images
- [ ] `DELETE /experiences/{id}/images/{image_id}` - Delete image
- [ ] `GET /experiences/{id}/availability` - Check availability

**Features:**
- [ ] Pagination with limit/offset
- [ ] Filtering by category, location, price range, duration
- [ ] Sorting by name, price, rating, newest
- [ ] Multi-language content retrieval
- [ ] Image optimization with Cloudinary/S3
- [ ] Slug generation and uniqueness validation

**Database Models & Schemas:**
```python
# models.py
- Experience (SQLAlchemy model)
- ExperienceTranslation
- Category
- Location
- Availability (slots)
- Image

# schemas.py
- ExperienceCreate, ExperienceUpdate
- ExperienceResponse (with translations)
- ExperienceListItem (for list view)
```

#### 4.2 Backend: Media Module (backend/app/modules/media/)
- [ ] Upload handler for images/videos
- [ ] Cloudinary/S3 integration
- [ ] Image optimization (thumbnails, different sizes)
- [ ] Delete handler
- [ ] CDN configuration

#### 4.3 Frontend: Experience Feature (frontend/src/features/experiences/)

**Pages:**
- [ ] Experiences listing: `/[locale]/experiences`
  - Grid layout with cards
  - Skeleton loaders while fetching
  - Filters sidebar (category, price, duration, rating)
  - Sort options (popular, newest, price: low-high)
  - Pagination controls
  - Search bar
  
- [ ] Experience detail: `/[locale]/experiences/[slug]`
  - Hero image carousel
  - Title, rating, reviews count
  - Price and duration
  - Description and story content
  - Image gallery with modal
  - Location map (Google Maps integration)
  - Creator info card
  - Available dates/times calendar view
  - Reviews section
  - "Book Now" button

**Components:**
```
frontend/src/features/experiences/
├── components/
│   ├── ExperienceCard.tsx (grid item with skeleton)
│   ├── ExperienceFilters.tsx (sidebar filter)
│   ├── ImageCarousel.tsx (hero images)
│   ├── ReviewSection.tsx
│   ├── CreatorCard.tsx
│   └── AvailabilityCalendar.tsx
├── hooks/
│   ├── useExperiences.ts (React Query)
│   ├── useExperienceDetail.ts
│   └── useFilters.ts (filter state)
├── api/
│   └── experiencesApi.ts
├── types/
│   └── experience.types.ts
└── pages/ (in app/[locale]/)
    ├── page.tsx (listing)
    └── [slug]/
        └── page.tsx (detail)
```

#### 4.4 Frontend: Creator Portal (backend/app/modules/creators/)

**Backend Endpoints:**
- [ ] `GET /creators/me/experiences` - List my experiences
- [ ] `POST /creators/me/experiences` - Create new
- [ ] `PUT /creators/me/experiences/{id}` - Edit with translations
- [ ] `POST /creators/me/experiences/{id}/availability` - Manage slots
- [ ] `GET /creators/me/dashboard` - Stats and metrics

**Pages:**
- [ ] Creator dashboard: `/[locale]/creator/dashboard`
  - Revenue stats (total, this month)
  - Bookings overview
  - Experience performance (views, conversion rate)
  - Recent bookings table
  
- [ ] Experience management: `/[locale]/creator/experiences`
  - List of my experiences
  - Create/edit forms
  - Experience analytics
  
- [ ] Edit experience: `/[locale]/creator/experiences/[id]/edit`
  - Multi-language form (tabs for different languages)
  - Image upload
  - Availability time slots management
  - Pricing and duration

**Frontend Pages:**
```
frontend/src/features/creator/
├── components/
│   ├── ExperienceForm.tsx (create/edit with i18n)
│   ├── AvailabilityManager.tsx
│   ├── DashboardStats.tsx
│   └── ImageUploadDropzone.tsx
├── hooks/
│   ├── useCreatorExperiences.ts
│   ├── useCreateExperience.ts
│   └── useUpdateExperience.ts
├── api/
│   └── creatorApi.ts
└── pages/
    ├── dashboard/
    ├── experiences/
    └── [id]/edit/
```

#### 4.5 Search & Filter Backend
- [ ] Full-text search implementation (PostgreSQL TSVECTOR)
- [ ] Elasticsearch integration (optional, for scalability)
- [ ] Filter aggregation endpoint

#### 4.6 Ratings & Reviews Backend
- [ ] `POST /experiences/{id}/reviews` - Create review
- [ ] `GET /experiences/{id}/reviews` - List reviews
- [ ] Rating calculation and caching

### 👥 Team Requirements
- Senior Backend Developer (1.5 FTE)
- Backend Developer (1 FTE)
- Senior Frontend Developer (1.5 FTE)
- Frontend Developer (1 FTE)
- Product/UX Designer (0.5 FTE)

### 🔗 Dependencies
- ✅ Phase 2 (Backend foundation)
- ✅ Phase 3 (Frontend foundation)

### ✅ Success Criteria
- [x] Experience listing displays with all filters working
- [x] Detail page loads and displays correctly
- [x] Creator can manage experiences (CRUD)
- [x] Image upload works and optimizes images
- [x] Multi-language content displays correctly
- [x] Search functionality returns relevant results
- [x] Performance: listing page loads in <2s
- [x] Mobile UI responsive and touch-friendly

### 📦 MVP v0.2 Release
**What's included:** Experience browsing, creator portal  
**What's NOT included:** Booking, payments

---

## Phase 5: Booking & Payment Integration (Weeks 11-14)

### 🎯 Objectives
- Implement booking system with concurrency safety
- Integrate payment gateway
- Set up payment webhooks
- Implement email notifications
- Build booking management

### 📋 Deliverables

#### 5.1 Backend: Booking Module (backend/app/modules/bookings/)

**Endpoints:**
- [ ] `GET /experiences/{id}/availability` - Check available slots
- [ ] `POST /bookings/init` - Initialize booking with row locking
- [ ] `POST /bookings/{id}/confirm` - Confirm after payment
- [ ] `GET /bookings/{id}` - Get booking details
- [ ] `GET /bookings` - List user bookings
- [ ] `POST /bookings/{id}/cancel` - Cancel booking
- [ ] `POST /webhooks/payment` - Payment gateway webhook

**Critical Implementation:**
```python
# services.py - Concurrency Safe Booking
async def create_booking_safe(
    user_id: int,
    experience_id: int,
    slot_time: datetime,
    num_participants: int,
    db_session
):
    """
    Thread-safe booking creation using row-level locking.
    
    Process:
    1. Start transaction
    2. SELECT FOR UPDATE on Availability slot
    3. Verify capacity
    4. Create Booking with PENDING status
    5. Commit transaction
    6. Return payment_url
    """
    async with db_session.begin():
        # Lock the slot
        slot = await db_session.execute(
            select(AvailabilitySlot)
            .where(...)
            .with_for_update()
        )
        
        # Verify capacity
        if slot.remaining_capacity < num_participants:
            raise BookingCapacityError()
        
        # Create booking
        booking = Booking(...)
        db_session.add(booking)
        await db_session.flush()
        
        return booking
```

**Booking Models:**
```python
# models.py
- Booking
- AvailabilitySlot
- PaymentTransaction
- GroupBooking (for multi-user bookings)
```

#### 5.2 Backend: Payment Integration

**Payment Gateway:** Stripe / Razorpay / Paddle (vendor TBD)

- [ ] Payment initialization endpoint
- [ ] Webhook receiver for payment confirmation
- [ ] Webhook verification (signature validation)
- [ ] Refund handling logic
- [ ] Payment transaction logging

**Endpoints:**
- [ ] `POST /payments/create-session` - Initiate payment
- [ ] `POST /webhooks/payment/{provider}` - Webhook handler

**Environment Configuration:**
```
PAYMENT_PROVIDER=stripe  # or razorpay
STRIPE_SECRET_KEY=...
STRIPE_PUBLISHABLE_KEY=...
WEBHOOK_SECRET=...
```

#### 5.3 Backend: Email Service

**Task Queue:** Celery or ARQ

- [ ] Email templates (booking confirmation, reminder, cancellation)
- [ ] Send confirmation email after payment
- [ ] Send reminder email 24h before
- [ ] Send cancellation email

**Implementation Options:**
```python
# Using ARQ (simpler)
async def send_booking_confirmation_email(task):
    booking_id = task.data['booking_id']
    # Send email...

# Using Celery (more robust)
@shared_task
def send_booking_confirmation_email(booking_id):
    # Send email...
```

**Email Templates:**
- Booking confirmation (with QR code)
- Pre-event reminder
- Cancellation notice
- Receipt/Invoice

#### 5.4 Frontend: Checkout Feature (frontend/src/features/checkout/)

**Pages:**
- [ ] Booking form: `/[locale]/experiences/[slug]/book`
  - Date & time selection (calendar + time picker)
  - Number of participants
  - Participant details form (names, emails)
  - Special requirements textarea
  - Price breakdown
  - Terms & conditions checkbox
  
- [ ] Checkout/Payment: `/[locale]/checkout/[bookingId]`
  - Payment method selection
  - Stripe/Razorpay embedded form
  - Loading state during payment
  - Success/error handling

- [ ] Booking confirmation: `/[locale]/bookings/[id]/confirmed`
  - Booking details
  - QR code / confirmation number
  - Calendar invite button
  - Itinerary/what-to-bring info
  - Share booking button

- [ ] My bookings: `/[locale]/dashboard/bookings`
  - List of user's bookings
  - Status indicators (pending, confirmed, completed, cancelled)
  - Countdown timer for upcoming
  - Cancel button with confirmation

**Components:**
```
frontend/src/features/checkout/
├── components/
│   ├── BookingForm.tsx (date/time/participants)
│   ├── ParticipantDetails.tsx
│   ├── PriceBreakdown.tsx
│   ├── PaymentForm.tsx (Stripe/Razorpay)
│   ├── ConfirmationPage.tsx
│   └── BookingCard.tsx (in list)
├── hooks/
│   ├── useCreateBooking.ts
│   ├── useConfirmBooking.ts
│   └── useUserBookings.ts
├── api/
│   ├── bookingApi.ts
│   └── paymentApi.ts
├── types/
│   └── booking.types.ts
└── pages/ (in app/[locale]/)
```

#### 5.5 Frontend: Payment Integration

**Stripe Integration:**
```typescript
// lib/stripe.ts
import { loadStripe } from '@stripe/js';

export const stripePromise = loadStripe(
  process.env.NEXT_PUBLIC_STRIPE_KEY!
);

// In PaymentForm.tsx
const { elements, stripe } = useElements();
const handleSubmit = async (e) => {
  const result = await stripe.confirmPayment({
    elements,
    confirmParams: {
      return_url: `${window.location.origin}/bookings/confirm`
    }
  });
};
```

#### 5.6 Backend: Booking Confirmations & Notifications

- [ ] Queue-based email sending (Celery/ARQ)
- [ ] SMS reminders (optional, Twilio integration)
- [ ] Push notifications for app
- [ ] In-app notifications

#### 5.7 Database Additions

```sql
-- New tables
- bookings
- booking_participants
- availability_slots
- payment_transactions
- email_logs
- notifications
```

### 👥 Team Requirements
- Senior Backend Developer (1.5 FTE)
- Backend Developer (1 FTE)
- Senior Frontend Developer (1.5 FTE)
- Frontend Developer (1 FTE)
- QA/Tester (1 FTE)

### 🔗 Dependencies
- ✅ Phase 2 (Backend)
- ✅ Phase 3 (Frontend)
- ✅ Phase 4 (Experience management)

### ✅ Success Criteria
- [x] Booking flow works end-to-end
- [x] No double-booking (concurrency tested)
- [x] Payment processing secure and validated
- [x] Confirmation emails sent successfully
- [x] Booking status updates correctly after payment
- [x] User receives confirmation on their dashboard
- [x] Refund logic works (if supported)
- [x] Test with production-like payment amounts

### 📦 MVP v1.0 Release
**What's included:** Full booking and payment flow  
**What's NOT included:** Admin features, analytics, advanced i18n

---

## Phase 6: Admin & Creator Portal Enhancements (Weeks 15-17)

### 🎯 Objectives
- Build admin dashboard
- Creator analytics and performance metrics
- Booking management for creators
- Commission/payment management

### 📋 Deliverables

#### 6.1 Backend: Admin Module (backend/app/modules/admin/)

**Endpoints:**
- [ ] `GET /admin/dashboard` - System overview
- [ ] `GET /admin/experiences` - List all experiences (with filters)
- [ ] `PUT /admin/experiences/{id}/approve` - Approve creator experience
- [ ] `PUT /admin/experiences/{id}/reject` - Reject experience
- [ ] `GET /admin/bookings` - All bookings with search
- [ ] `GET /admin/users` - User management
- [ ] `PUT /admin/users/{id}/status` - Suspend/activate user
- [ ] `GET /admin/reports` - Revenue, bookings, users reports

**Authorization:**
- Only admin role can access
- Use middleware for role-based access control

#### 6.2 Backend: Creator Payout Module (backend/app/modules/payouts/)

**Endpoints:**
- [ ] `GET /creators/me/payouts` - Payout history
- [ ] `POST /creators/me/payouts/request` - Request payout
- [ ] `GET /creators/me/earnings` - ETD earnings
- [ ] `PUT /creators/me/banking-details` - Update payout method

**Features:**
- Calculate earnings with commission deduction
- Payout status tracking (pending, processing, completed)
- Bank transfer or PayPal integration

#### 6.3 Frontend: Admin Dashboard

**Access:** `/[locale]/admin/` (role-protected)

**Pages:**
- [ ] Admin dashboard home: `/admin/dashboard`
  - Key metrics (total revenue, bookings, users)
  - Charts (revenue trend, bookings by category)
  - Recent activity feed
  - Pending approvals count
  
- [ ] Experiences moderation: `/admin/experiences`
  - List all experiences
  - Status filter (approved, pending, rejected)
  - Approve/reject modal with notes
  - Delete experience
  
- [ ] Bookings management: `/admin/bookings`
  - Search and filter by status, date, user
  - View booking details
  - Issue refunds (if needed)
  - Export bookings (CSV)
  
- [ ] Users management: `/admin/users`
  - User list with search
  - User details modal
  - Suspend/unsuspend user
  - View user booking history
  
- [ ] Reports & Analytics: `/admin/reports`
  - Revenue by time period
  - Top experiences
  - User retention
  - Conversion funnel

**Components:**
```
frontend/src/features/admin/
├── components/
│   ├── DashboardMetrics.tsx
│   ├── RevenueChart.tsx
│   ├── ApprovalModal.tsx
│   ├── UserManagementTable.tsx
│   └── ExperienceModPanel.tsx
├── hooks/
│   ├── useAdminDashboard.ts
│   ├── useAdminExperiences.ts
│   └── useAdminMetrics.ts
├── api/
│   └── adminApi.ts
└── pages/
    ├── dashboard/
    ├── experiences/
    ├── bookings/
    ├── users/
    └── reports/
```

#### 6.4 Frontend: Creator Analytics

**Pages:**
- [ ] Creator dashboard enhanced: `/[locale]/creator/dashboard`
  - Revenue stats (breakdown by experience)
  - Booking trends chart
  - Most booked experiences
  - Upcoming bookings with participant count
  - Reviews and ratings overview
  
- [ ] Experience analytics: `/[locale]/creator/experiences/[id]/analytics`
  - Views over time
  - Conversion rate
  - Average rating
  - Reviews list

- [ ] Payouts: `/[locale]/creator/payouts`
  - Earnings summary
  - Payout history (table)
  - Request payout form
  - Banking details management

#### 6.5 Backend: Revenue Report Generation
- [ ] Generate reports on demand
- [ ] Schedule monthly/quarterly reports
- [ ] Export capabilities (PDF, CSV)

### 👥 Team Requirements
- Senior Backend Developer (1 FTE)
- Senior Frontend Developer (1.5 FTE)
- Frontend Developer (0.5 FTE)
- Designer (0.5 FTE)

### 🔗 Dependencies
- ✅ Phase 5 (Booking & payments)

### ✅ Success Criteria
- [x] Admins can approve/reject experiences
- [x] Admins can view all bookings and filter
- [x] Creators see accurate earnings and analytics
- [x] Payout requests processed successfully
- [x] Reports generated with correct calculations
- [x] Role-based access control enforced

### 📦 MVP v1.5 Release
**What's included:** Admin panel, creator analytics  
**What's NOT included:** Advanced analytics, fraud detection

---

## Phase 7: Advanced Features & Optimization (Weeks 18-20)

### 🎯 Objectives
- Implement complete i18n for all content
- Add advanced search and recommendations
- Implement social features
- Set up analytics and tracking
- Performance optimization

### 📋 Deliverables

#### 7.1 Complete Internationalization (i18n)

**Backend:**
- [ ] Ensure all user-facing content in *_translations tables
- [ ] API returns correct translations based on Accept-Language
- [ ] Fallback strategy when translation missing

**Frontend:**
- [ ] nextISO translation files for all pages
  - Common: buttons, errors, messages
  - Auth: login, register, password reset
  - Experiences: listings, details, reviews
  - Booking: checkout, confirmation
  - Creator: dashboard, forms, analytics
  - Admin: dashboard, management
  
- [ ] Language switcher on all pages
- [ ] RTL support if needed (Arabic, Hebrew, etc.)

**Supported Languages (Phase 1):**
- English (en)
- Vietnamese (vi)
- (Expandable in future)

#### 7.2 Advanced Features

**A. Wishlist/Favorites:**
- [ ] Backend endpoint: `POST /users/me/favorites/{id}`
- [ ] Frontend: Heart icon on experience cards
- [ ] Wishlist page: `/[locale]/dashboard/wishlist`

**B. Social Sharing:**
- [ ] Share booking confirmation on Facebook/Twitter/WhatsApp
- [ ] Share experience to social media
- [ ] Referral link generation

**C. Reviews & Ratings:**
- [ ] Post-booking review invitation email
- [ ] Review form with photo upload
- [ ] Star rating and text review
- [ ] Review moderation in admin

**D. Recommendations Engine:**
- [ ] Personalized experience recommendations based on browsing history
- [ ] "Similar experiences" on detail page
- [ ] "Trending now" section on home page

#### 7.3 Backend Analytics Integration

**Events to Track:**
- Experience viewed
- Experience bookmarked
- Booking initiated
- Payment completed
- Review posted

**Tools:**
- [ ] Implement event logging table
- [ ] Send events to Google Analytics / Mixpanel
- [ ] Queue-based event processing

#### 7.4 Frontend Analytics Integration

**Google Analytics / Mixpanel Setup:**
- [ ] Page views tracking
- [ ] Event tracking (CTA clicks, form completions)
- [ ] Conversion tracking
- [ ] User journey tracking

#### 7.5 Performance Optimization

**Backend Optimization:**
- [ ] Database query optimization (indexes, query analysis)
- [ ] Redis caching for frequent queries
- [ ] API response compression (gzip)
- [ ] Async task processing optimization
- [ ] Database connection pooling

**Frontend Optimization:**
- [ ] Image lazy loading
- [ ] Code splitting by route
- [ ] Bundle size analysis and optimization
- [ ] Generate static pages where possible
- [ ] Service worker for offline support
- [ ] CDN setup for static assets

**Monitoring:**
- [ ] APM (Application Performance Monitoring) dashboard
- [ ] Error rate monitoring
- [ ] Response time tracking
- [ ] Database query performance
- [ ] Frontend performance metrics (Lighthouse CI)

#### 7.6 Mobile App Considerations

- [ ] Design responsive for app-like PWA
- [ ] Native app capability (future phase)
- [ ] Push notification support

### 👥 Team Requirements
- Senior Backend Developer (1 FTE)
- Senior Frontend Developer (1 FTE)
- DevOps/Performance Engineer (0.5 FTE)
- Translator/Localization Specialist (0.5 FTE)

### 🔗 Dependencies
- ✅ Phase 5 (Core features)
- ✅ Phase 6 (Admin features)

### ✅ Success Criteria
- [x] Multi-language support complete (en, vi)
- [x] Analytics events logged and visible in dashboard
- [x] Page load time optimized (<2s)
- [ ] Frontend bundle size <500KB (gzipped)
- [x] Lighthouse score >90
- [x] 99.5% API uptime
- [x] All pages mobile responsive

---

## Phase 8: Testing, Polishing & Production Launch (Weeks 21-22)

### 🎯 Objectives
- Comprehensive testing (unit, integration, E2E)
- Security audit and hardening
- Performance load testing
- Documentation and training
- Production deployment

### 📋 Deliverables

#### 8.1 Backend Testing

**Unit Tests (Pytest):**
- [ ] Authentication logic
- [ ] Booking concurrency safety
- [ ] Payment processing
- [ ] Email notification queuing
- Target coverage: >85%

**Integration Tests:**
- [ ] API endpoint integration
- [ ] Database transactions
- [ ] Payment webhook handling
- [ ] Email queue processing

**Load Testing:**
```bash
# Using Locust or Apache JMeter
- Simulate 1000 concurrent users
- Verify no data corruption
- Check response times under load
- Database connection pool limits
```

#### 8.2 Frontend Testing

**Unit Tests (Vitest/Jest):**
- [ ] Component rendering
- [ ] State management (Zustand)
- [ ] Hook logic
- [ ] Utility functions
- Target coverage: >80%

**E2E Tests (Playwright/Cypress):**
```javascript
// Key user journeys
- Complete registration flow
- Browse experiences and filter
- Complete booking and payment
- View booking confirmation
- Create and manage experience (creator)
```

**Visual Regression Testing:**
- Screenshot comparison across screen sizes
- Browser compatibility testing

#### 8.3 Security Audit

**Backend Security:**
- [ ] OWASP Top 10 compliance check
- [ ] SQL injection prevention verification
- [ ] XSS protection validation
- [ ] CSRF token implementation
- [ ] Rate limiting on sensitive endpoints
- [ ] Input validation and sanitization
- [ ] Secure headers (CORS, CSP, etc.)

**Frontend Security:**
- [ ] Content Security Policy implementation
- [ ] Secure cookie settings (HttpOnly, Secure, SameSite)
- [ ] XSS protection
- [ ] API key exposure check
- [ ] Dependency vulnerability scan (npm audit)

**Infrastructure Security:**
- [ ] SSL/TLS certificate setup
- [ ] Firewall configuration
- [ ] Database encryption at rest
- [ ] API rate limiting
- [ ] DDoS protection (if on AWS/Cloudflare)

#### 8.4 Performance Load Testing

**Database:**
- [ ] Max concurrent connections stress test
- [ ] Query performance under load
- [ ] Index effectiveness verification

**API:**
- [ ] 5,000+ concurrent request handling
- [ ] Average response time <500ms
- [ ] P99 response time <2s

**Frontend:**
- [ ] Performance budget enforcement
- [ ] Lighthouse CI setup
- [ ] Real User Monitoring (RUM) setup

#### 8.5 Documentation

**Code Documentation:**
- [ ] API documentation (Swagger/OpenAPI)
- [ ] Deployment guide
- [ ] Architecture decision records (ADRs)
- [ ] Setup and development guide
- [ ] Troubleshooting guide

**User Documentation:**
- [ ] Creator portal user guide
- [ ] Admin dashboard guide
- [ ] FAQ for users
- [ ] Help center articles

#### 8.6 Staging Environment

- [ ] Deploy to staging using production infrastructure
- [ ] Conduct UAT (User Acceptance Testing)
- [ ] Team and beta user testing
- [ ] Bug fixing and refinement

#### 8.7 Production Deployment

**Pre-launch Checklist:**
- [ ] Database backup strategy verified
- [ ] Monitoring and alerts configured
- [ ] disaster recovery plan documented
- [ ] Support team trained
- [ ] Status page setup
- [ ] Incident response plan ready

**Deployment:**
- [ ] Zero-downtime deployment strategy (blue-green, canary)
- [ ] Database migrations run successfully
- [ ] All services healthy
- [ ] API endpoints responding
- [ ] Frontend accessible

**Post-launch:**
- [ ] Monitor error rates and performance
- [ ] Check user feedback channels
- [ ] Be ready for hotfixes
- [ ] Announce launch on marketing channels

#### 8.8 Documentation & Training

**Internal Team:**
- [ ] Architecture walkthrough
- [ ] Codebase orientation
- [ ] Deployment procedures training
- [ ] Support escalation procedures
- [ ] On-call rotation setup

**Creator Training:**
- [ ] How to onboard as creator
- [ ] How to create/manage experiences
- [ ] How to handle bookings
- [ ] Payout process explained

### 👥 Team Requirements
- QA/Test Engineer (1.5 FTE)
- DevOps/Infrastructure Engineer (1 FTE)
- Security Specialist (0.5 FTE)
- Technical Writer (0.5 FTE)
- Backend Lead (0.5 FTE)
- Frontend Lead (0.5 FTE)

### 🔗 Dependencies
- ✅ All previous phases

### ✅ Success Criteria
- [x] >85% backend test coverage
- [x] >80% frontend test coverage
- [x] All E2E user journeys working
- [x] Security audit passed with no critical issues
- [x] API handles 5,000+ concurrent requests
- [x] Zero-downtime deployment successful
- [x] All monitoring and alerts working
- [x] Documentation complete

---

## Post-Launch: Scale & Iterate (Ongoing)

### Future Enhancements (Not in MVP)
1. **Machine Learning:**
   - Personalized recommendations
   - Fraud detection
   - Price optimization

2. **Expansion:**
   - Mobile native apps (iOS, Android)
   - WhatsApp/Telegram bot integration
   - Live streaming of experiences

3. **B2B Features:**
   - Corporate group bookings
   - Bulk experience packages
   - Custom itineraries

4. **Advanced Marketplace:**
   - Commission tiers based on creator performance
   - Affiliate program
   - Experience trending algorithm

5. **Community:**
   - Creator community features
   - User forums and guides
   - UGC (user-generated content)

---

## Resource Planning & Budget Estimate

### Team Composition (Peak Capacity)

| Role | Phase 1-2 | Phase 3-4 | Phase 5-6 | Phase 7-8 | Ongoing |
|------|-----------|-----------|-----------|-----------|---------|
| Backend (Senior) | 1 | 1.5 | 1.5 | 1 | 1 |
| Backend (Mid) | 1 | 1 | 1 | 0.5 | 0.5 |
| Frontend (Senior) | - | 1.5 | 1.5 | 1 | 1 |
| Frontend (Mid) | - | 1 | 1 | 0.5 | 0.5 |
| DevOps | 1 | 0.5 | 0.5 | 0.5 | 0.5 |
| QA/Testing | - | 0.5 | 1 | 1.5 | 0.5 |
| Product Manager | 0.5 | 0.5 | 0.5 | 0.5 | 0.5 |
| Designer | 0.5 | 0.5 | - | - | 0.3 |
| **Total** | **4** | **6** | **6.5** | **5** | **4.3** |

### Infrastructure Costs (Monthly Estimate)

| Component | Cost |
|-----------|------|
| Cloud hosting (AWS/GCP) | $1,000 - $2,000 |
| Database (managed PostgreSQL) | $300 - $600 |
| Redis cache | $50 - $200 |
| CDN/Image delivery | $200 - $500 |
| Email service | $100 - $500 |
| Payment processing fees | Variable (2-3% of revenue) |
| Monitoring & logging | $200 - $400 |
| **Total (pre-revenue)** | **$1,850 - $4,200** |

### Development Effort Summary

| Phase | Duration | Team Size | Effort (FTE-weeks) |
|-------|----------|-----------|-------------------|
| Phase 1 | 2 weeks | 4 | 8 |
| Phase 2 | 3 weeks | 6 | 18 |
| Phase 3 | 2 weeks | 6 | 12 |
| Phase 4 | 3 weeks | 6.5 | 19.5 |
| Phase 5 | 4 weeks | 6.5 | 26 |
| Phase 6 | 3 weeks | 5 | 15 |
| Phase 7 | 3 weeks | 4 | 12 |
| Phase 8 | 2 weeks | 5 | 10 |
| **TOTAL** | **22 weeks** | - | **120.5 FTE-weeks** |

**Timeline at full speed:** 6 months  
**Alternative (phased hiring):** 8-10 months

---

## Critical Path Dependencies

```
Phase 1: Foundation
    ↓
Phase 2: Backend Core ← Phase 1
    ↓
Phase 3: Frontend + Auth ← Phase 1, 2
    ↓
Phase 4: Experience Mgmt ← Phase 2, 3
    ↓
Phase 5: Booking & Payment ← Phase 2, 3, 4
    ↓
Phase 6: Admin & Creator Analytics ← Phase 5
    ↓
Phase 7: Advanced Features ← Phase 6
    ↓
Phase 8: Testing & Launch ← Phase 7
```

**Key Blockers:**
- Payment gateway approval (can delay Phase 5)
- Cloudinary/S3 setup (needed for Phase 4)
- Third-party API integrations

---

## Risk Mitigation

| Risk | Probability | Impact | Mitigation |
|------|-------------|--------|-----------|
| Payment gateway delays | Medium | High | Start integration early, have backup provider |
| Scope creep | High | High | Strict feature gating, MVP discipline |
| Performance issues at scale | Medium | High | Load testing in Phase 8, capacity planning |
| Security vulnerabilities | Low | Critical | Regular audits, penetration testing |
| Team turnover | Medium | Medium | Documentation, code reviews, knowledge sharing |
| Technical debt accumulation | High | Medium | Refactoring time in each phase, code review |

---

## Success Metrics

### Phase-wise KPIs

**Phase 3 (MVP v0.1):**
- ✅ 5+ developers can deploy and run locally
- ✅ Authentication working end-to-end

**Phase 4 (MVP v0.2):**
- ✅ 10+ beta users browsing experiences
- ✅ Creator can manage 5+ experiences

**Phase 5 (MVP v1.0):**
- ✅ 50+ test bookings completed
- ✅ $0 payment failures (100% success rate in testing)
- ✅ No double-bookings in stress test

**Phase 6 (MVP v1.5):**
- ✅ 100+ active creators
- ✅ Admin can moderate and manage platform

**Phase 7:**
- ✅ Multi-language support active
- ✅ Page load time <2s (50th percentile)
- ✅ Lighthouse score >90

**Phase 8 (Launch):**
- ✅ 99.5% API uptime
- ✅ 0 critical security issues
- ✅ Full test coverage >80%
- ✅ Zero-downtime deployment successful

---

## Appendix: Quick Reference

### Key Technologies at a Glance
- **Frontend:** Next.js 16+, TypeScript, Tailwind, Shadcn/UI, Framer Motion, React Query, Zustand
- **Backend:** FastAPI, PostgreSQL, Redis, SQLAlchemy, Pydantic v2
- **Infrastructure:** Docker, Docker Compose
- **Testing:** Pytest (backend), Vitest/Jest (frontend), Playwright/Cypress (E2E)
- **Deployment:** GitHub Actions, Docker, cloud platform (AWS/GCP/DigitalOcean)

### Key Files to Create/Modify
```
backend/
├── alembic/versions/  # Database migrations
├── app/
│   ├── core/          # Config, exceptions, security
│   ├── modules/       # Auth, experiences, bookings, etc.
│   ├── shared/        # Common utilities
│   └── main.py        # Entry point
└── tests/             # Unit and integration tests

frontend/
├── src/
│   ├── app/           # Next.js routes with i18n
│   ├── components/    # Shared UI components
│   ├── features/      # Feature modules
│   ├── lib/           # Utils and configuration
│   └── types/         # TypeScript interfaces
└── tests/             # Unit and E2E tests
```

### Environment Variables Template
```
# Backend
DATABASE_URL=postgresql://user:pass@localhost/localgems
REDIS_URL=redis://localhost:6379
JWT_SECRET=your-secret-key
PAYMENT_PROVIDER=stripe
STRIPE_SECRET_KEY=...
SMTP_SERVER=...
CELERY_BROKER_URL=...

# Frontend
NEXT_PUBLIC_API_URL=http://localhost:8000
NEXT_PUBLIC_STRIPE_KEY=...
NEXT_PUBLIC_GOOGLE_MAPS_KEY=...
```

---

**Document Version:** 1.0  
**Last Updated:** February 16, 2026  
**Created by:** AI Assistant  
**Status:** Ready for Team Review
