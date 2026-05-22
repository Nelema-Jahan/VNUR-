# VENOVA — AI-Powered Venue Booking Platform

## 📋 Project Overview

**Venova** is a full-stack web application for discovering and booking venues for events. The platform specializes in wedding halls, conference rooms, rooftops, gardens, auditoriums, and sports venues across Bangladesh. It features AI-powered recommendations, real-time availability, and instant booking confirmation.

**Project Type:** Full-Stack Web Application  
**Build Status:** Production-Ready Development Environment  
**Node Version:** v20.20.2 or higher  
**Package Manager:** npm / Bun  

---

## ✨ Core Features

### 1. **Venue Discovery & Browsing**
- Browse 1,200+ verified venues across Bangladesh
- Filter by category (Wedding, Conference, Birthday, Rooftop, Auditorium, Sports)
- Real-time venue availability checking
- Detailed venue information (price, ratings, capacity, amenities)
- Search functionality with location filters

### 2. **AI-Powered Venue Assistant**
- Conversational AI chatbot powered by Google Gemini
- Natural language venue recommendations
- Personalized suggestions based on event type, guest count, budget, and location
- 24/7 support for venue inquiries
- Maintains conversation context (last 12 messages)

### 3. **User Authentication & Authorization**
- Role-based access control (User, Owner, Admin)
- Email/password authentication via Supabase
- User profile management
- Secure session management
- Protected routes based on user roles

### 4. **Booking Management**
- Create and track venue bookings
- View booking history
- Instant booking confirmation
- Payment integration ready

### 5. **Venue Owner Dashboard** (Optional)
- Manage venue listings
- View bookings and inquiries
- Update venue information and availability
- Admin controls for venue moderation

### 6. **Admin Panel** (Optional)
- Manage all venues on the platform
- User management
- Booking oversight
- Analytics and reports

---

## 🛠️ Technology Stack

### **Frontend Framework**
- **TanStack Start** (`@tanstack/react-start` v1.167.50)
  - *Purpose:* Full-stack React framework with SSR (Server-Side Rendering) support
  - *Why:* Provides modern React development with built-in routing and server capabilities
  - *Features:* Automatic code splitting, SSR for SEO optimization, HMR (Hot Module Replacement)

### **Routing & Navigation**
- **TanStack Router** (`@tanstack/react-router` v1.168.25)
  - *Purpose:* Type-safe, file-based routing system
  - *Features:* 
    - File-based routing in `/src/routes/`
    - Route guards and nested layouts
    - URL synchronization with state
    - Automatic route tree generation

### **UI Component Library**
- **shadcn/ui** - Premium pre-built React components
  - *Components Included:*
    - Accordion, Alert, Avatar, Badge, Breadcrumb
    - Button, Calendar, Card, Carousel, Chart
    - Checkbox, Collapsible, Command, Context Menu, Dialog
    - Drawer, Dropdown Menu, Form, Hover Card, Input
    - Label, Menubar, Navigation Menu, Pagination, Popover
    - Progress, Radio Group, Resizable, Scroll Area, Select
    - Separator, Sheet, Sidebar, Skeleton, Slider
    - Switch, Table, Tabs, Textarea, Toggle
    - Tooltip, and more...

- **Radix UI** (`@radix-ui/*` packages)
  - *Purpose:* Unstyled, accessible component primitives
  - *Used For:* Base components for shadcn/ui and custom components

### **Styling & Layout**
- **Tailwind CSS** (`tailwindcss` v4.2.1 & `@tailwindcss/vite` v4.2.1)
  - *Purpose:* Utility-first CSS framework
  - *Features:*
    - Custom color palette with CSS variables
    - Gradients for hero sections and branding
    - Responsive design (mobile-first)
    - Dark mode support ready
    - Animation utilities

- **CVA** (`class-variance-authority` v0.7.1)
  - *Purpose:* Build component style variants programmatically
  - *Used For:* Dynamic button and component styling

- **Tailwind Merge** (`tailwind-merge` v3.5.0)
  - *Purpose:* Merge Tailwind CSS classes without conflicts

- **tw-animate-css** (`tw-animate-css` v1.3.4)
  - *Purpose:* Additional animation utilities

### **State Management**
- **TanStack Query** (`@tanstack/react-query` v5.83.0)
  - *Purpose:* Server state management and data fetching
  - *Used For:*
    - Caching venue data
    - Automatic synchronization with backend
    - Request deduplication
    - Optimistic updates for bookings
    - Background refetching

### **Form Handling**
- **React Hook Form** (`react-hook-form` v7.71.2)
  - *Purpose:* Lightweight form library
  - *Features:* 
    - Minimal re-renders
    - Small bundle size
    - Easy integration with validation

- **Zod** (`zod` v3.24.2)
  - *Purpose:* TypeScript-first schema validation
  - *Used For:* 
    - Login/signup form validation
    - API payload validation
    - Type-safe form schemas

- **Hook Form Resolvers** (`@hookform/resolvers` v5.2.2)
  - *Purpose:* Integration layer between React Hook Form and Zod

### **Database & Backend**
- **Supabase** (`@supabase/supabase-js` v2.105.4)
  - *Purpose:* Open-source Firebase alternative with PostgreSQL backend
  - *Services Used:*
    - **Auth:** Email/password authentication with JWT tokens
    - **Database:** PostgreSQL with RLS (Row Level Security)
    - **Realtime:** WebSocket support for live updates
  - *Database Tables:*
    - `venues` - Venue information (name, location, category, price, capacity, etc.)
    - `profiles` - User profile data (full_name, avatar, etc.)
    - `user_roles` - Role assignments (user, owner, admin)
    - `bookings` - Reservation information (user_id, venue_id, dates, status)

### **AI/LLM Integration**
- **Google Gemini API** (via Lovable AI Gateway)
  - *Model:* `google/gemini-3-flash-preview`
  - *Purpose:* Natural language processing for chatbot
  - *Endpoint:* `https://ai.gateway.lovable.dev/v1/chat/completions`
  - *Features:*
    - Real-time conversational responses
    - Context awareness (maintains last 12 messages)
    - Venue recommendation logic built into system prompt
    - Rate limiting and credit management

### **Utilities & Helpers**
- **Date-fns** (`date-fns` v4.1.0)
  - *Purpose:* Modern date utility library
  - *Used For:* Date formatting in bookings and availability calendars

- **Lucide React** (`lucide-react` v0.575.0)
  - *Purpose:* Beautiful SVG icon library
  - *Icons Used:* Navigation, actions, status indicators

- **Embla Carousel** (`embla-carousel-react` v8.6.0)
  - *Purpose:* Responsive carousel/slider
  - *Used For:* Venue image galleries, testimonials

- **React Day Picker** (`react-day-picker` v9.14.0)
  - *Purpose:* Date picker component
  - *Used For:* Booking date selection

- **Sonner** (`sonner` v2.0.7)
  - *Purpose:* Toast notification library
  - *Used For:* Success/error messages

- **Vaul** (`vaul` v1.1.2)
  - *Purpose:* Drawer component
  - *Used For:* Mobile navigation, filters

- **Recharts** (`recharts` v2.15.4)
  - *Purpose:* React charting library
  - *Used For:* Analytics dashboards (optional)

- **CLSX** (`clsx` v2.1.1)
  - *Purpose:* Utility for constructing className strings

- **cmdk** (`cmdk` v1.1.1)
  - *Purpose:* Command menu / palette component
  - *Used For:* Quick venue search, keyboard navigation

- **Input OTP** (`input-otp` v1.4.2)
  - *Purpose:* OTP input component
  - *Used For:* Two-factor authentication (future feature)

- **React Resizable Panels** (`react-resizable-panels` v4.6.5)
  - *Purpose:* Resizable split-view panels
  - *Used For:* Admin dashboard layouts

### **Build & Development**
- **Vite** (`vite` v7.3.1)
  - *Purpose:* Next-generation build tool
  - *Features:*
    - Lightning-fast HMR (Hot Module Replacement)
    - Optimized production builds
    - Built-in dev server
    - ES module support

- **TanStack Router Vite Plugin** (`@tanstack/router-vite-plugin` v1.131.28)
  - *Purpose:* Automatic route code generation
  - *Generates:* `/src/routeTree.gen.ts` with type-safe routes

- **TypeScript** (`typescript` v5.8.3)
  - *Purpose:* Type safety across the entire application
  - *Config:* `tsconfig.json` with strict mode enabled

- **Cloudflare Wrangler** (`wrangler` v4.25.0)
  - *Purpose:* CLI for deploying to Cloudflare Workers
  - *Used For:* Serverless deployment (optional)

- **Cloudflare Vite Plugin** (`@cloudflare/vite-plugin` v1.25.5)
  - *Purpose:* Vite integration for Cloudflare Workers
  - *Features:* Environment variable management, deployment helpers

### **Code Quality & Linting**
- **ESLint** (`eslint` v9.32.0)
  - *Plugins:*
    - `eslint-plugin-react-hooks` - React hooks best practices
    - `eslint-plugin-react-refresh` - Fast refresh optimization
    - `typescript-eslint` - TypeScript support

- **Prettier** (`prettier` v3.7.3)
  - *Purpose:* Code formatter
  - *Plugins:*
    - `eslint-plugin-prettier` - ESLint integration
    - `eslint-config-prettier` - Disable conflicting rules

---

## 🏗️ Architecture Overview

### **Client-Side Architecture**

```
┌─────────────────────────────────────────┐
│         React Application               │
├─────────────────────────────────────────┤
│ TanStack Router (File-Based Routing)    │
├─────────────────────────────────────────┤
│  Pages & Components                     │
│  ├── Home (/index.tsx)                  │
│  ├── Venues (/venues.tsx)               │
│  ├── Venue Detail (/venues.$venueId)    │
│  ├── Login (/login.tsx)                 │
│  ├── Signup (/signup.tsx)               │
│  ├── Bookings (/_authenticated.tsx)     │
│  ├── Profile (/_authenticated.profile)  │
│  ├── Owner (/_authenticated.owner)      │
│  └── Admin (/_authenticated.admin)      │
├─────────────────────────────────────────┤
│ State Management: TanStack Query        │
├─────────────────────────────────────────┤
│ UI Layer: shadcn/ui + Radix Components  │
├─────────────────────────────────────────┤
│ Styling: Tailwind CSS                   │
├─────────────────────────────────────────┤
│ Forms: React Hook Form + Zod            │
└─────────────────────────────────────────┘
```

### **Server-Side Architecture**

```
┌─────────────────────────────────────────┐
│     TanStack Start SSR Server           │
├─────────────────────────────────────────┤
│ API Routes (/src/routes/api/)           │
│ ├── /api/chat (POST) - AI Chatbot       │
│ └── (More routes can be added)          │
├─────────────────────────────────────────┤
│ Server Entry Point: server.ts           │
│ Client Entry Point: client.tsx          │
├─────────────────────────────────────────┤
│ Middleware (Error handling, Auth)       │
├─────────────────────────────────────────┤
│ Port: 8080 (Development)                │
└─────────────────────────────────────────┘
```

### **Data Flow**

**Frontend → Backend Flow:**
```
User Action 
  → React Component 
  → TanStack Query (caching) 
  → Fetch to API/Supabase
  → Response handling
  → UI Update
```

**Backend → Frontend Flow:**
```
API Request (/api/chat)
  → TanStack Router handler
  → Gemini API call
  → Response formatting
  → JSON response to client
  → Client receives and displays
```

---

## 📁 Project Structure

```
src/
├── client.tsx                    # Client entry point for development
├── server.ts                     # SSR server entry point
├── router.tsx                    # Router initialization
├── routeTree.gen.ts              # Auto-generated route tree (DO NOT EDIT)
├── start.ts                      # TanStack Start initialization
├── styles.css                    # Global styles + Tailwind directives
│
├── routes/                       # File-based routes (TanStack Router)
│   ├── __root.tsx                # Root layout wrapper
│   ├── index.tsx                 # Home page (/)
│   ├── login.tsx                 # Login page (/login)
│   ├── signup.tsx                # Signup page (/signup)
│   ├── venues.tsx                # Venues listing (/venues)
│   ├── venues.$venueId.tsx       # Venue detail (/venues/:id)
│   ├── _authenticated.tsx        # Protected routes layout
│   ├── _authenticated.bookings   # Bookings page (/bookings)
│   ├── _authenticated.profile    # User profile (/profile)
│   ├── _authenticated.owner      # Owner dashboard (/owner)
│   ├── _authenticated.admin      # Admin panel (/admin)
│   └── api/
│       └── chat.ts               # AI Chatbot API endpoint (POST /api/chat)
│
├── components/                   # Reusable React components
│   ├── Navbar.tsx                # Navigation header
│   ├── Footer.tsx                # Page footer
│   ├── Logo.tsx                  # Logo component
│   ├── ChatbotWidget.tsx         # AI assistant float widget
│   ├── VenueCard.tsx             # Venue listing card component
│   └── ui/                       # shadcn/ui components (50+ components)
│       ├── button.tsx
│       ├── input.tsx
│       ├── card.tsx
│       ├── dialog.tsx
│       ├── form.tsx
│       └── ... (many more)
│
├── hooks/                        # Custom React hooks
│   └── use-mobile.tsx            # Mobile viewport detection hook
│
├── lib/                          # Utility functions and helpers
│   ├── auth.tsx                  # Authentication context & functions
│   ├── venues.ts                 # Venue data types and mock data
│   ├── venuesApi.ts              # Supabase venue fetch functions
│   ├── utils.ts                  # General utilities
│   ├── error-page.ts             # Error page rendering
│   └── error-capture.ts          # Error capturing middleware
│
├── integrations/                 # External service integrations
│   └── supabase/
│       ├── client.ts             # Supabase client (browser)
│       ├── client.server.ts       # Supabase client (server)
│       ├── auth-middleware.ts     # Auth middleware
│       └── types.ts              # Supabase type definitions
│
└── assets/                       # Static assets
    ├── venue-ballroom.jpg
    ├── venue-conference.jpg
    ├── venue-rooftop.jpg
    └── venue-garden.jpg

supabase/
├── config.toml                   # Supabase configuration
└── migrations/
    ├── 20260512140211_*.sql      # Database migration 1
    └── 20260512140246_*.sql      # Database migration 2

Configuration Files:
├── vite.config.ts                # Vite build configuration
├── tsconfig.json                 # TypeScript configuration
├── package.json                  # Dependencies & scripts
├── components.json               # shadcn/ui configuration
├── eslint.config.js              # ESLint configuration
├── .env                          # Environment variables
├── .env.example                  # Environment template
├── wrangler.jsonc                # Cloudflare Workers config
└── bun.lock                      # Bun lock file (if using Bun)
```

---

## 🗄️ Database Schema

### **Supabase PostgreSQL Tables**

#### 1. **venues**
```sql
CREATE TABLE venues (
  id UUID PRIMARY KEY,
  slug VARCHAR UNIQUE,
  name VARCHAR,
  location VARCHAR,
  category VARCHAR,
  price INTEGER,
  rating DECIMAL,
  reviews INTEGER,
  capacity INTEGER,
  image VARCHAR,
  badge VARCHAR,
  pills TEXT[],
  description TEXT,
  created_at TIMESTAMP,
  updated_at TIMESTAMP
);
```
**Purpose:** Store all venue information  
**Primary Key:** `id`  
**Indexed:** `slug` (for quick lookups), `category`  

#### 2. **profiles**
```sql
CREATE TABLE profiles (
  id UUID PRIMARY KEY REFERENCES auth.users,
  full_name VARCHAR,
  avatar_url VARCHAR,
  created_at TIMESTAMP,
  updated_at TIMESTAMP
);
```
**Purpose:** Extended user profile data  
**Relationship:** 1:1 with `auth.users`  

#### 3. **user_roles**
```sql
CREATE TABLE user_roles (
  id UUID PRIMARY KEY,
  user_id UUID REFERENCES profiles,
  role VARCHAR (user, owner, admin),
  created_at TIMESTAMP
);
```
**Purpose:** Role-based access control  
**Roles:**
- `user` - Regular booking user
- `owner` - Venue owner/manager
- `admin` - Platform administrator

#### 4. **bookings** (Ready for implementation)
```sql
CREATE TABLE bookings (
  id UUID PRIMARY KEY,
  user_id UUID REFERENCES profiles,
  venue_id UUID REFERENCES venues,
  booking_date DATE,
  event_date DATE,
  guest_count INTEGER,
  status VARCHAR (pending, confirmed, cancelled),
  total_price DECIMAL,
  created_at TIMESTAMP,
  updated_at TIMESTAMP
);
```

**Database Location:** Supabase (Cloud-hosted PostgreSQL)  
**Security:** Row Level Security (RLS) policies enabled  

---

## 🔌 API Endpoints

### **Frontend to Backend**

#### **POST /api/chat**
- **Purpose:** AI chatbot conversation endpoint
- **Method:** POST
- **Request Body:**
  ```json
  {
    "messages": [
      {
        "role": "user",
        "content": "I need a wedding hall for 300 guests..."
      }
    ]
  }
  ```
- **Response:**
  ```json
  {
    "reply": "I'd recommend Grand Ballroom in Gulshan..."
  }
  ```
- **Error Responses:**
  - 429: Rate limit reached
  - 402: AI credits exhausted
  - 500: Server error
- **Backend Processing:**
  1. Validates API key (`LOVABLE_API_KEY`)
  2. Calls Google Gemini API
  3. Returns formatted response

### **Frontend to Supabase** (Client-side)

#### **Venue Queries**
```typescript
// Fetch all venues
supabase.from("venues").select("*").order("created_at")

// Fetch single venue by slug
supabase.from("venues").select("*").eq("slug", slug).maybeSingle()
```

#### **Auth Operations**
```typescript
// Sign up
supabase.auth.signUp({ email, password, options: {...} })

// Sign in
supabase.auth.signInWithPassword({ email, password })

// Sign out
supabase.auth.signOut()

// Get session
supabase.auth.getSession()

// Auth state change listener
supabase.auth.onAuthStateChange(callback)
```

#### **Profile Queries**
```typescript
// Load user profile
supabase.from("profiles").select("full_name").eq("id", userId)

// Load user roles
supabase.from("user_roles").select("role").eq("user_id", userId)
```

---

## 🔐 Authentication Flow

### **Sign Up Process**
```
User enters name, email, password, role
  ↓
Zod validates input
  ↓
Supabase.auth.signUp({ email, password, options })
  ↓
Verification email sent
  ↓
User profile created in `profiles` table
  ↓
Role assigned in `user_roles` table
  ↓
Redirect to login or confirmation page
```

### **Login Process**
```
User enters email, password
  ↓
Supabase.auth.signInWithPassword()
  ↓
JWT token generated and stored
  ↓
loadProfile() called to fetch user data
  ↓
User context updated
  ↓
Redirect to dashboard (based on role)
```

### **Protected Routes**
- Routes wrapped with `_authenticated` layout
- `_authenticated.tsx` checks `user` and `loading` states
- Redirects to `/login` if not authenticated
- Shows loading state while fetching auth status

---

## 🚀 Development & Deployment

### **Local Development**
```bash
# Install dependencies
npm install

# Set environment variables
cp .env.example .env
# Edit .env with your Supabase credentials

# Start dev server
npm run dev

# Access at http://localhost:8080
```

### **Environment Variables**
```
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_PUBLISHABLE_KEY=your_public_key
LOVABLE_API_KEY=your_api_key (for AI chatbot)
```

### **Build for Production**
```bash
# Build optimized production bundle
npm run build

# Preview production build locally
npm run preview
```

### **Deploy to Cloudflare Workers**
```bash
# Install Wrangler globally
npm install -g wrangler

# Login to Cloudflare
wrangler login

# Set secrets
wrangler secret put VITE_SUPABASE_URL
wrangler secret put VITE_SUPABASE_PUBLISHABLE_KEY

# Deploy
npm run build && wrangler deploy
```

### **Code Quality**
```bash
# Run linter
npm run lint

# Format code with Prettier
npm run format
```

---

## 📊 Data Flow Diagrams

### **Venue Discovery Flow**
```
User lands on home page
  ↓
Clicks "Browse all venues"
  ↓
→ Navigate to /venues
  ↓
VenuesPage component loads
  ↓
useEffect triggers fetchVenues()
  ↓
Supabase query: venues.select("*").order("created_at")
  ↓
Data cached in TanStack Query
  ↓
User filters by category
  ↓
Frontend filters cached data
  ↓
Venues displayed with VenueCard components
```

### **AI Chatbot Flow**
```
User opens ChatbotWidget
  ↓
Types question: "I need a wedding hall..."
  ↓
Clicks "Ask AI" button
  ↓
Frontend sends POST /api/chat
  ↓
Request body includes message history (last 12 messages)
  ↓
Server validates API key
  ↓
Server calls Google Gemini API with system prompt
  ↓
Gemini processes venue recommendation logic
  ↓
Returns natural language response
  ↓
Client receives response
  ↓
Displays in ChatbotWidget UI
  ↓
User can continue conversation
```

### **User Booking Flow** (Future)
```
User selects a venue
  ↓
Click "Book Now"
  ↓
→ Navigate to /venues/{id}
  ↓
Display venue details and booking form
  ↓
User selects date, guest count, etc.
  ↓
Form validates with Zod
  ↓
Submit booking to /api/bookings (POST)
  ↓
Backend creates booking record in DB
  ↓
Email confirmation sent
  ↓
Booking appears in /bookings page
  ↓
Payment integration (Stripe/bKash - optional)
```

---

## 🎨 UI/UX Features

### **Design System**
- **Color Palette:** Primary, Secondary, Accent, Neutral colors with CSS variables
- **Spacing:** 4px base grid for consistency
- **Typography:** System fonts with Tailwind scale
- **Shadows:** Subtle elevation levels for depth
- **Gradients:** Brand gradient for hero sections

### **Responsive Design**
- Mobile-first approach
- Breakpoints: sm (640px), md (768px), lg (1024px), xl (1280px)
- Flexible grid layouts
- Touch-friendly interactive elements

### **Accessibility**
- Semantic HTML
- ARIA labels where needed
- Keyboard navigation support
- Form validation with clear error messages
- Screen reader friendly

### **Interactions**
- Hover states on buttons and links
- Loading states for async operations
- Toast notifications for feedback
- Smooth transitions and animations
- Icon indicators for actions

---

## 🔑 Key Features Breakdown

### **1. Home Page (`/`)**
- Hero section with search functionality
- Category pills (Wedding, Conference, etc.)
- Stats section (1,200+ venues, 48k+ bookings, etc.)
- Popular venues showcase (3 featured venues)
- AI assistant banner
- Navigation and footer

### **2. Venues Page (`/venues`)**
- All venues with infinite scroll capability
- Category filter buttons
- Responsive grid layout
- Venue cards with ratings and pricing
- Search results display

### **3. Venue Detail Page (`/venues/:id`)**
- Large image carousel
- Detailed venue information
- Amenities/features list
- Pricing and capacity info
- Reviews and ratings
- "Book Now" call-to-action

### **4. Authentication Pages**
- **Login (`/login`):** Email/password authentication
- **Signup (`/signup`):** User registration with role selection
- Client-side validation
- Error message display
- Redirect based on user role

### **5. Protected User Pages** (Requires Authentication)
- **Bookings (`/bookings`):** View and manage reservations
- **Profile (`/profile`):** Edit user information
- **Owner Dashboard (`/owner`):** Manage venue listings (if owner role)
- **Admin Panel (`/admin`):** Manage all platforms (if admin role)

### **6. AI Chatbot Widget**
- Floating action button with AI icon
- Expandable chat interface
- Message history in conversation
- Real-time responses from Gemini
- Venue recommendation capability

---

## 📈 Performance Optimizations

1. **Code Splitting:** TanStack Router automatic route-level code splitting
2. **Caching:** TanStack Query caches venue data and API responses
3. **Image Optimization:** Local image assets for fast loading
4. **Lazy Loading:** Components loaded on demand
5. **Minification:** Production builds minified by Vite
6. **Tree Shaking:** Unused code removed in production
7. **TypeScript:** Type safety prevents runtime errors
8. **ESM Modules:** Modern JavaScript module system

---

## 🛡️ Security Features

1. **Authentication:** Supabase Auth with JWT tokens
2. **Row Level Security:** Database policies prevent unauthorized access
3. **Environment Variables:** Secrets kept in `.env` file
4. **HTTPS Only:** Supabase provides encrypted connections
5. **API Key Validation:** AI endpoint validates API keys
6. **Input Validation:** Zod validates all user inputs
7. **Type Safety:** TypeScript prevents many security issues

---

## 📝 Development Workflow

### **Adding a New Feature**
1. Create route file in `/src/routes/`
2. Create component files in `/src/components/`
3. Add helper functions in `/src/lib/`
4. Use TanStack Query for data fetching
5. Use Zod for form validation
6. Style with Tailwind CSS
7. Test locally with `npm run dev`
8. Run linter: `npm run lint`
9. Build: `npm run build`

### **Database Changes**
1. Create migration in Supabase dashboard
2. Run migration to apply schema changes
3. Update TypeScript types if needed
4. Update query functions in `/src/lib/venuesApi.ts`

### **Deploying Changes**
```bash
npm run build       # Build optimized bundle
npm run lint        # Check code quality
npm run format      # Format code
wrangler deploy     # Deploy to Cloudflare Workers
```

---

## 📚 Additional Resources

- **TanStack Documentation:** https://tanstack.com
- **Supabase Docs:** https://supabase.com/docs
- **Tailwind CSS:** https://tailwindcss.com/docs
- **shadcn/ui:** https://ui.shadcn.com
- **React Documentation:** https://react.dev
- **TypeScript:** https://www.typescriptlang.org/docs

---

## 🎯 Future Enhancements

1. **Payment Integration:** Stripe/bKash for booking payments
2. **Real-time Availability:** WebSocket updates from Supabase
3. **Reviews & Ratings:** User reviews and feedback system
4. **Email Notifications:** Booking confirmations and reminders
5. **Analytics Dashboard:** Metrics for owners and admins
6. **Advanced Search:** Filters for amenities, price range, capacity
7. **Mobile App:** React Native version
8. **Multi-language:** Bengali language support
9. **Virtual Tours:** 360° venue tours
10. **Wishlist:** Save favorite venues

---

## 📞 Support & Troubleshooting

### **Port 8080 Already in Use**
```bash
# Kill the process using port 8080
lsof -ti:8080 | xargs kill -9
# Or use Wrangler for deployment
```

### **Supabase Connection Issues**
- Verify `.env` has correct credentials
- Check Supabase dashboard for API keys
- Ensure IP whitelist allows your connection

### **AI Chatbot Not Working**
- Verify `LOVABLE_API_KEY` is set
- Check AI credits in Lovable workspace
- Ensure network allows external API calls

---

**Project Version:** 1.0  
**Last Updated:** May 22, 2026  
**Status:** Production-Ready Development Environment
