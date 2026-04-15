# AI E-Commerce Store

A complete Next.js 15 e-commerce application with AI-powered product management, live chat, and social login.

## Features

- **Customer Store**: Public-facing e-commerce with products, cart, checkout
- **Admin Dashboard**: Protected admin panel with inventory management
- **AI Product Manager**: Natural language product creation via GPT-4
- **Live Chat**: Real-time messenger-style chat between customers and admin
- **Social Login**: Google, Facebook, Instagram, WhatsApp authentication
- **Inventory Tracking**: Automatic pre-order toggle when out of stock

## Tech Stack

- **Frontend**: Next.js 15 (App Router), Tailwind CSS, shadcn/ui
- **Database**: MongoDB Atlas + Mongoose
- **Auth**: Clerk
- **Real-time**: Socket.io
- **AI**: OpenAI GPT-4o

## Installation

```bash
# Install dependencies
npm install

# Copy environment variables
cp .env.example .env

# Configure .env with your keys (see below)

# Run development server
npm run dev
```

## Environment Variables

### Required

```
MONGODB_URI=mongodb+srv://...
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_test_...
CLERK_SECRET_KEY=sk_test_...
OPENAI_API_KEY=sk-...
```

### Optional

```
NEXT_PUBLIC_SOCKET_URL=...
UPLOADTHING_SECRET=...
STRIPE_SECRET_KEY=...
```

## MongoDB Atlas Setup

1. Create a MongoDB Atlas account at https://www.mongodb.com/cloud/atlas
2. Create a free cluster
3. Get connection string: mongodb+srv://username:password@cluster...
4. Add to MONGODB_URI in .env

## Clerk Setup

1. Go to https://clerk.com and create application
2. Copy Publishable Key and Secret Key to .env
3. Configure redirect URLs in Clerk dashboard:
   - http://localhost:3000/login → Sign in
   - http://localhost:3000/ → After sign in
   - http://localhost:3000/admin → Admin redirect

## Available Commands

```bash
npm run dev        # Development server
npm run build     # Production build
npm run start     # Production server
npm run db:seed   # Seed database with sample data
npm run lint      # Lint code
```

## Project Structure

```
src/
├── app/
│   ├── (shop)/           # Customer pages
│   │   ├── page.tsx      # Home
│   │   ├── products/     # Product listing & detail
│   │   ├── cart/        # Shopping cart
│   │   └── checkout/    # Checkout form
│   ├── admin/           # Admin dashboard
│   │   ├── products/   # Product management
│   │   ├── orders/    # Order management
│   │   ├── users/    # User management
│   │   ├── live-chat/# Real-time chat
│   │   └── ai-assistant/ # AI product manager
│   ├── api/            # API routes
│   └── login/          # Auth pages
├── components/
│   ├── ui/            # shadcn/ui components
│   └── store/         # Store components
├── lib/
│   ├── mongodb.ts     # DB connection
│   └── actions/     # Server actions
└── models/           # Mongoose schemas
```

## Social Login Setup

### Google
1. Go to Google Cloud Console
2. Create OAuth credentials
3. Add to Clerk dashboard

### Facebook
1. Go to Meta for Developers
2. Create app and get credentials
3. Add to Clerk dashboard

### Instagram
1. Create Facebook app with Instagram Basic Display
2. Add credentials to Clerk

### WhatsApp
1. Set up Twilio or Firebase
2. Configure in Clerk (if supported)

## Admin Access

- First admin must be created via seed script or manually in MongoDB
- Set role to "ADMIN" in User collection
- Access /admin routes only with ADMIN role

## AI Product Manager

The AI assistant at `/admin/ai-assistant` can:
- Create products from natural language descriptions
- Update existing products
- Generate product descriptions
- Suggest pricing strategies

Example: "Create a wireless blue headphone for $99 with 50 stock"

## Live Chat

- Customer: Bottom-right chat bubble on all pages
- Admin: /admin/live-chat for customer conversations
- Messages are stored in MongoDB and real-time via Socket.io

## License

MIT