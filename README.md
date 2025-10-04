# ALX Listing App - Milestone 5: API Integration

This project implements API integration for an Airbnb clone application as part of ALX Milestone 5.

## Features Implemented

### 1. Property Listing Page (`pages/index.tsx`)
- Fetches property data from `/api/properties` endpoint
- Displays properties dynamically using PropertyCard component
- Handles loading states and error handling

### 2. Property Detail Page (`pages/property/[id].tsx`)
- Fetches individual property details from `/api/properties/:id` endpoint
- Uses dynamic routing with Next.js router
- Displays property information and reviews

### 3. Booking Page (`pages/booking/index.tsx`)
- Submits booking data to `/api/bookings` endpoint via POST request
- Handles form validation and user feedback
- Shows loading states during submission

### 4. Reviews Section (`components/property/ReviewSection.tsx`)
- Fetches reviews from `/api/properties/:id/reviews` endpoint
- Displays reviews dynamically with proper formatting
- Handles loading and empty states

## API Endpoints Expected

- `GET /api/properties` - Fetch all properties
- `GET /api/properties/:id` - Fetch specific property details
- `POST /api/bookings` - Submit booking data
- `GET /api/properties/:id/reviews` - Fetch property reviews

## Technologies Used

- Next.js with TypeScript
- React Hooks (useState, useEffect)
- Axios for HTTP requests
- Tailwind CSS for styling
- Dynamic routing with Next.js

## Installation

```bash
npm install
npm run dev
```

## Project Structure

```
├── pages/
│   ├── index.tsx              # Property listing page
│   ├── property/[id].tsx      # Property detail page
│   ├── booking/index.tsx      # Booking form page
│   └── _app.tsx               # App wrapper
├── components/property/
│   ├── PropertyCard.tsx       # Property card component
│   ├── PropertyDetail.tsx    # Property detail component
│   └── ReviewSection.tsx     # Reviews component
├── types/
│   └── Property.ts            # TypeScript interfaces
└── styles/
    └── globals.css            # Global styles with Tailwind
```

## Key Features

- ✅ Dynamic data fetching with axios
- ✅ Loading and error state handling
- ✅ Form submission to API endpoints
- ✅ Dynamic routing based on property IDs
- ✅ TypeScript type safety
- ✅ Responsive design with Tailwind CSS
