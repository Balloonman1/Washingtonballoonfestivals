# Washington Balloon Festivals

A production-ready, mobile-first web application for Seattle Ballooning that provides comprehensive information about hot air balloon festivals and glows in Washington State, with live day-of flight status updates and integrated booking capabilities.

## Features

### Public Features
- **Festival Directory**: Complete guide to Washington balloon festivals (Winthrop, Walla Walla, Prosser)
- **Live Status Updates**: Day-of flight status (Go/Hold/Canceled) for each festival day
- **Balloon Glows Directory**: Separate event listings for evening balloon glow events
- **Booking Integration**: Embedded booking widgets with real-time availability
- **Mobile-First Design**: Optimized for all devices with fast performance
- **SEO Optimized**: Clean URLs, structured data, and Core Web Vitals compliance

### Admin Features
- **Secure Authentication**: Email/password login with bcrypt hashing and JWT sessions
- **Festival Management**: Create/edit festivals, set dates, descriptions, and spectator tips
- **Status Updates**: Real-time status management for each festival day
- **Availability Labels**: Set "Limited spots" or "Sold out" tags per day
- **Booking Embeds**: Manage embedded booking widget code
- **Audit Logging**: Track all admin changes with timestamps
- **Pacific Time**: All timestamps displayed in PT/PDT

## Tech Stack

- **Framework**: Next.js 14 (App Router, TypeScript)
- **Database**: PostgreSQL (Supabase or Neon recommended)
- **Authentication**: JWT with jose, bcryptjs
- **Hosting**: Vercel (recommended)
- **Styling**: CSS Modules with custom design system

## Installation

### Prerequisites
- Node.js 18+ 
- PostgreSQL database (Supabase or Neon account)

### Setup

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd wa-balloon-festivals
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env
   ```
   
   Edit `.env` and add:
   ```
   DATABASE_URL=postgresql://user:password@host:port/database
   JWT_SECRET=<generate-with-openssl-rand-base64-32>
   NODE_ENV=development
   ```

4. **Initialize the database**
   
   Run the schema.sql file against your PostgreSQL database:
   ```bash
   psql $DATABASE_URL < schema.sql
   ```
   
   Or using a GUI tool like pgAdmin or TablePlus, run the contents of `schema.sql`.

5. **Create your first admin user**
   
   The schema includes a default admin account:
   - Email: `admin@seattleballooning.com`
   - Password: `admin123`
   
   **CRITICAL**: Change this password immediately after first login!

6. **Run development server**
   ```bash
   npm run dev
   ```
   
   Open [http://localhost:3000](http://localhost:3000)

## Database Setup

### Using Supabase

1. Create a new project at [supabase.com](https://supabase.com)
2. Go to Project Settings > Database
3. Copy the connection string (mode: Session, not Transaction)
4. Run the schema.sql using Supabase SQL Editor or any SQL client

### Using Neon

1. Create a new project at [neon.tech](https://neon.tech)
2. Copy the connection string from your project dashboard
3. Run the schema.sql using Neon SQL Editor or any SQL client

## Deployment

### Vercel (Recommended)

1. **Push to GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin <your-repo-url>
   git push -u origin main
   ```

2. **Deploy to Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Import your GitHub repository
   - Add environment variables:
     - `DATABASE_URL`
     - `JWT_SECRET`
     - `NODE_ENV=production`
   - Deploy

3. **Verify deployment**
   - Visit your Vercel URL
   - Test public pages: `/`, `/festivals`, `/glows`
   - Test admin login: `/admin/login`

## Admin Usage

### First-Time Setup

1. Log in at `/admin/login`
   - Default: admin@seattleballooning.com / admin123
   - **Change password immediately!**

2. Navigate to `/admin/dashboard`

3. Create or edit festivals:
   - Add festival details
   - Set official festival days
   - Configure ride structure flags
   - Add booking embed code

4. Update day-of status:
   - Select festival day
   - Set status: Go/Hold/Canceled
   - Optional: Set availability label

### Managing Festival Status

Festival days can have these statuses:
- **Flights are a go** (Green): Weather is good, flights confirmed
- **Weather hold** (Yellow): Uncertain weather, decision pending
- **Canceled** (Red): Flights canceled
- **Status pending** (Gray): Not yet updated

Update times automatically display in Pacific Time.

### Adding Booking Embeds

1. Get embed code from your booking provider
2. Paste into festival's "Booking Embed Code" field
3. Save
4. Embed appears on public festival page

## Project Structure

```
wa-balloon-festivals/
├── app/
│   ├── admin/          # Admin panel (protected)
│   ├── api/            # API routes
│   ├── festivals/      # Festival pages
│   ├── glows/          # Glow event pages
│   ├── components/     # Reusable components
│   ├── globals.css     # Global styles
│   ├── layout.tsx      # Root layout
│   └── page.tsx        # Home page
├── lib/
│   ├── auth.ts         # Authentication utilities
│   └── db.ts           # Database connection
├── types/
│   └── index.ts        # TypeScript types
├── utils/
│   └── dates.ts        # Date formatting utilities
├── public/             # Static assets
├── schema.sql          # Database schema
└── package.json        # Dependencies
```

## SEO Optimization

The application includes:
- Clean, descriptive URLs (`/festivals/winthrop-balloon-festival`)
- Structured data (Event and FAQ schemas)
- Meta tags and Open Graph data
- Optimized Core Web Vitals
- Mobile-first responsive design

## Future WordPress Integration

The public pages are designed to be easily embedded or reverse-proxied into WordPress:
- Keep the Next.js app deployed separately
- Use WordPress reverse proxy plugin or iframe embedding
- Route `/festivals` in WordPress to the Next.js app
- Maintain separate admin panel access

## Security Notes

1. **Change default admin password** immediately
2. **Use strong JWT_SECRET** (generate with `openssl rand -base64 32`)
3. **Enable HTTPS** in production (automatic on Vercel)
4. **Restrict admin access** to trusted IPs if possible
5. **Regular backups** of the PostgreSQL database

## Support

For issues or questions:
- Check the documentation in this README
- Review the code comments
- Consult Next.js and PostgreSQL docs

## License

Proprietary - Seattle Ballooning © 2025
