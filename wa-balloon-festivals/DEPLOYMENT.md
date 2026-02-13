# Deployment Guide - Washington Balloon Festivals

## Quick Start Deployment

### Option 1: Vercel + Supabase (Recommended)

**Total time: ~15 minutes**

#### Step 1: Set up Supabase Database (5 min)

1. Go to [supabase.com](https://supabase.com) and create account
2. Click "New Project"
   - Organization: Create or select
   - Name: `wa-balloon-festivals`
   - Database Password: Generate strong password (save it!)
   - Region: Choose closest to your users
3. Wait for database to initialize (~2 min)
4. Go to Settings > Database
5. Copy "Connection string" (Session mode)
   - Should look like: `postgresql://postgres:[YOUR-PASSWORD]@...`
6. Go to SQL Editor
7. Paste entire contents of `schema.sql` from the project
8. Click "Run"
9. Verify tables created in Table Editor

#### Step 2: Generate JWT Secret (1 min)

Run in terminal:
```bash
openssl rand -base64 32
```

Save the output - you'll need it for environment variables.

#### Step 3: Deploy to Vercel (5 min)

1. Push code to GitHub:
   ```bash
   git init
   git add .
   git commit -m "Initial deployment"
   git remote add origin <your-github-repo-url>
   git push -u origin main
   ```

2. Go to [vercel.com](https://vercel.com)
3. Click "Add New Project"
4. Import your GitHub repository
5. Configure project:
   - Framework Preset: Next.js (auto-detected)
   - Root Directory: ./
   - Build Command: `npm run build` (default)
   - Output Directory: `.next` (default)

6. Add Environment Variables:
   ```
   DATABASE_URL=<your-supabase-connection-string>
   JWT_SECRET=<your-generated-secret>
   NODE_ENV=production
   ```

7. Click "Deploy"
8. Wait for deployment (~2-3 min)

#### Step 4: Verify Deployment (2 min)

1. Visit your Vercel URL (e.g., `your-app.vercel.app`)
2. Test public pages:
   - Home: `/`
   - Festivals: `/festivals`
   - Glows: `/glows`
3. Test admin login: `/admin/login`
   - Email: `admin@seattleballooning.com`
   - Password: `admin123`
4. **IMMEDIATELY change admin password**

#### Step 5: Configure Custom Domain (Optional, 5 min)

1. In Vercel project settings > Domains
2. Add your domain: `festivals.seattleballooning.com`
3. Add DNS records (provided by Vercel)
4. Wait for DNS propagation (~5-60 min)

---

### Option 2: Vercel + Neon

Very similar to Supabase option:

1. Create Neon account at [neon.tech](https://neon.tech)
2. Create new project
3. Copy connection string from dashboard
4. Run `schema.sql` in Neon SQL Editor
5. Follow Vercel steps above with Neon DATABASE_URL

---

## Environment Variables Explained

### DATABASE_URL
Your PostgreSQL connection string. Format:
```
postgresql://username:password@host:port/database?sslmode=require
```

**Supabase format:**
```
postgresql://postgres.xxxxxxxxxxxx:[YOUR-PASSWORD]@aws-0-us-west-1.pooler.supabase.com:6543/postgres
```

**Neon format:**
```
postgresql://username:[YOUR-PASSWORD]@ep-xxx-xxx.us-east-2.aws.neon.tech/neondb
```

### JWT_SECRET
Secret key for signing authentication tokens. Must be:
- At least 32 characters
- Cryptographically random
- Never committed to Git
- Different for each environment

Generate with:
```bash
openssl rand -base64 32
```

### NODE_ENV
Set to `production` for deployed environments.

---

## Post-Deployment Checklist

- [ ] Public pages load correctly
- [ ] Admin login works
- [ ] Changed default admin password
- [ ] Tested festival creation
- [ ] Tested status updates
- [ ] Verified booking embeds render
- [ ] Mobile responsiveness checked
- [ ] SEO meta tags present (view source)
- [ ] HTTPS enabled (automatic on Vercel)
- [ ] Custom domain configured (if applicable)

---

## Database Migrations

When schema changes are needed:

1. **Create migration SQL file:**
   ```sql
   -- migration_001_add_field.sql
   ALTER TABLE festivals ADD COLUMN new_field TEXT;
   ```

2. **Test locally first:**
   ```bash
   psql $DATABASE_URL < migration_001_add_field.sql
   ```

3. **Apply to production:**
   - In Supabase: SQL Editor > paste migration > run
   - In Neon: SQL Editor > paste migration > run

4. **Commit migration file:**
   ```bash
   git add migrations/migration_001_add_field.sql
   git commit -m "Add new_field to festivals"
   ```

---

## Scaling Considerations

### Database
- **Supabase Free Tier**: 500MB, 2GB bandwidth/month
- **Supabase Pro**: $25/mo, 8GB, 50GB bandwidth
- **Neon Free Tier**: 512MB, 3GB storage
- **Neon Scale**: $19/mo+, autoscaling

### Vercel
- **Hobby**: Free, 100GB bandwidth
- **Pro**: $20/mo, 1TB bandwidth
- Automatic scaling, CDN included

### Performance Optimization
- Database indexes (already in schema.sql)
- Next.js static generation for festival pages
- Revalidation timers (already configured)
- Image optimization (if adding images)

---

## Monitoring & Maintenance

### Vercel Dashboard
- View deployment logs
- Monitor function execution
- Check analytics
- Set up alerts

### Database Monitoring
- **Supabase**: Dashboard > Database > Health
- **Neon**: Dashboard > Monitoring

### Regular Maintenance
- Weekly: Review admin audit logs
- Monthly: Check database size
- Quarterly: Review and optimize queries
- As needed: Update dependencies

### Backups
- **Supabase**: Automatic daily backups (7 day retention on free, 30 days on Pro)
- **Neon**: Point-in-time restore on paid plans
- **Manual**: Export via pgAdmin or command line

---

## Troubleshooting

### "Cannot connect to database"
1. Check DATABASE_URL is correct
2. Verify database is running (check provider dashboard)
3. Check SSL mode required: add `?sslmode=require` to URL
4. Verify IP allowlist (Supabase/Neon may require)

### "Invalid credentials" on login
1. Verify schema.sql ran successfully
2. Check admin_users table has entries
3. Try resetting password via SQL:
   ```sql
   UPDATE admin_users 
   SET password_hash = '$2a$10$...' -- new hash
   WHERE email = 'admin@seattleballooning.com';
   ```

### Build fails on Vercel
1. Check build logs in Vercel dashboard
2. Verify all dependencies in package.json
3. Ensure TypeScript errors resolved
4. Check environment variables set

### Pages not updating
1. Check revalidation settings in page files
2. Manually revalidate in Vercel dashboard
3. Clear browser cache
4. Check database connection active

---

## Security Best Practices

1. **Never commit .env files** - Already in .gitignore
2. **Rotate JWT_SECRET** periodically
3. **Use strong admin passwords** - min 16 chars
4. **Enable 2FA** on Vercel and database provider
5. **Review audit logs** for suspicious activity
6. **Keep dependencies updated** - run `npm audit`
7. **Rate limit admin endpoints** (future enhancement)
8. **Backup database** regularly

---

## Custom Domain Setup

### DNS Configuration

Add these records to your domain's DNS:

**For root domain (example.com):**
```
A     @     76.76.21.21
AAAA  @     2606:4700:10::6816:1515
```

**For subdomain (festivals.example.com):**
```
CNAME  festivals  cname.vercel-dns.com
```

*Note: Exact values provided by Vercel after adding domain*

### SSL Certificate
- Automatic via Vercel
- Provisioned within minutes
- Auto-renewal

---

## Support Contacts

- **Vercel Support**: vercel.com/support
- **Supabase Support**: supabase.com/support  
- **Neon Support**: neon.tech/docs

---

## Next Steps After Deployment

1. Add your first real festival data
2. Test booking widget integration
3. Create glow event entries
4. Share link with team
5. Set up analytics (Vercel Analytics or Google Analytics)
6. Plan content updates schedule
7. Create admin user accounts for staff
