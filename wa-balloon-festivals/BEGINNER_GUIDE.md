# Complete Beginner's Guide: Zero to Live Website

## What We're Going to Do

1. Download the project
2. Put it on GitHub
3. Deploy it live (free hosting)
4. Set up the database (free)
5. Access your live website!

**Total time: 30-45 minutes**
**Cost: $0 (everything is free)**

---

## Step 1: Download and Extract (5 minutes)

### A. Download the Project

1. Click the **wa-balloon-festivals.zip** download link above
2. Save it to your computer (Downloads folder is fine)
3. **Extract/Unzip it:**
   - **Windows**: Right-click → "Extract All"
   - **Mac**: Double-click the ZIP file
4. You should now have a folder called `wa-balloon-festivals`

### B. Open in a Code Editor (Optional but Recommended)

1. Download **VS Code** (free): https://code.microsoft.com/
2. Install it
3. Open VS Code
4. Click "File" → "Open Folder"
5. Select the `wa-balloon-festivals` folder

---

## Step 2: Install Node.js (5 minutes)

You need Node.js to run the project locally.

1. Go to: https://nodejs.org/
2. Download the **LTS version** (left green button)
3. Install it (just click Next, Next, Next)
4. **Verify it worked:**
   - Open Terminal/Command Prompt
   - Type: `node --version`
   - You should see something like `v20.11.0`

---

## Step 3: Put Your Code on GitHub (10 minutes)

### A. Create a GitHub Account

1. Go to: https://github.com/
2. Click "Sign up"
3. Create a free account
4. Verify your email

### B. Install Git

**Windows:**
1. Download from: https://git-scm.com/download/windows
2. Install with default settings

**Mac:**
- Open Terminal
- Type: `git --version`
- If not installed, follow the prompts to install

### C. Upload Your Project to GitHub

**Using GitHub Desktop (Easiest):**

1. Download **GitHub Desktop**: https://desktop.github.com/
2. Install and sign in with your GitHub account
3. Click "Add" → "Add Existing Repository"
4. Select your `wa-balloon-festivals` folder
5. Click "Create Repository on GitHub"
6. Name it: `wa-balloon-festivals`
7. Make it **Private** (recommended)
8. Click "Publish repository"

**Done!** Your code is now on GitHub.

**Using Command Line (Alternative):**

1. Open Terminal/Command Prompt
2. Navigate to your project:
   ```bash
   cd /path/to/wa-balloon-festivals
   ```
3. Run these commands:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   ```
4. Go to GitHub.com, click "+" → "New repository"
5. Name it `wa-balloon-festivals`, click "Create repository"
6. Copy the commands shown and run them in your Terminal

---

## Step 4: Set Up Free Database (10 minutes)

We'll use **Supabase** (it's free and easy).

### A. Create Supabase Account

1. Go to: https://supabase.com/
2. Click "Start your project"
3. Sign up with GitHub (easiest) or email

### B. Create a New Project

1. Click "New Project"
2. Choose your organization (or create one)
3. Fill in:
   - **Name**: `wa-balloon-festivals`
   - **Database Password**: Click "Generate a password" and **SAVE IT**
   - **Region**: Choose closest to you
4. Click "Create new project"
5. Wait 2-3 minutes for setup

### C. Set Up the Database

1. Once ready, click "SQL Editor" in the left menu
2. Click "New query"
3. Open the `schema.sql` file from your project folder
4. **Copy all the contents** of schema.sql
5. **Paste it** into the Supabase SQL Editor
6. Click "Run" (or press Ctrl/Cmd + Enter)
7. You should see "Success" messages

### D. Get Your Database URL

1. Click "Project Settings" (gear icon at bottom left)
2. Click "Database"
3. Scroll to "Connection string"
4. Select "URI" tab
5. Copy the connection string
6. **Important**: Replace `[YOUR-PASSWORD]` with your actual password

Your connection string looks like:
```
postgresql://postgres.xxxxxxxxxxxx:[YOUR-PASSWORD]@aws-0-us-west-1.pooler.supabase.com:6543/postgres
```

**Save this!** You'll need it soon.

---

## Step 5: Deploy to Vercel (10 minutes)

Vercel gives you free hosting for Next.js apps.

### A. Create Vercel Account

1. Go to: https://vercel.com/
2. Click "Sign Up"
3. **Sign up with GitHub** (easiest way)
4. Authorize Vercel to access your GitHub

### B. Import Your Project

1. Click "Add New..." → "Project"
2. Find `wa-balloon-festivals` in your repository list
3. Click "Import"

### C. Configure the Project

1. **Framework Preset**: Next.js (auto-detected)
2. **Root Directory**: Leave as `./`
3. **Build Settings**: Leave defaults

### D. Add Environment Variables

Click "Environment Variables" and add these:

**Variable 1:**
- **Name**: `DATABASE_URL`
- **Value**: Paste your Supabase connection string from Step 4D

**Variable 2:**
- **Name**: `JWT_SECRET`
- **Value**: Generate a secret key:
  - **Easy way**: Go to https://passwordsgenerator.net/
  - Generate a 32+ character random password
  - Copy and paste it here
  
**Variable 3:**
- **Name**: `NODE_ENV`
- **Value**: `production`

### E. Deploy!

1. Click "Deploy"
2. Wait 2-3 minutes
3. 🎉 **You'll see "Congratulations!"**

---

## Step 6: Visit Your Live Website! (2 minutes)

1. Vercel will show you a URL like: `wa-balloon-festivals-xxxx.vercel.app`
2. Click "Visit" or copy the URL
3. **Your website is LIVE!**

### Test It Out:

**Public Pages:**
- Home: `https://your-url.vercel.app/`
- Festivals: `https://your-url.vercel.app/festivals`
- Glows: `https://your-url.vercel.app/glows`

**Admin Panel:**
- Login: `https://your-url.vercel.app/admin/login`
  - Email: `admin@seattleballooning.com`
  - Password: `admin123`

**⚠️ IMPORTANT: Change the admin password immediately!**

---

## Step 7: Add Your Own Domain (Optional, 10 minutes)

If you have a domain like `seattleballooning.com`:

1. In Vercel, go to your project
2. Click "Settings" → "Domains"
3. Enter: `festivals.seattleballooning.com`
4. Vercel will give you DNS records
5. Add those records in your domain registrar (GoDaddy, Namecheap, etc.)
6. Wait 5-60 minutes for DNS to update
7. Your site will be live at your custom domain!

---

## What You Just Built

✅ A professional festival website  
✅ Admin panel to update content  
✅ Live status updates  
✅ Booking widget capability  
✅ Mobile-responsive design  
✅ Free hosting on Vercel  
✅ Free database on Supabase  

---

## Common Issues & Solutions

### "npm: command not found"
- Node.js isn't installed correctly
- Restart your Terminal/Command Prompt after installing Node.js

### "Cannot connect to database"
- Double-check your DATABASE_URL in Vercel
- Make sure you replaced `[YOUR-PASSWORD]` with your actual password
- Verify the connection string ends with `/postgres`

### "Invalid credentials" when logging into admin
- The database setup didn't complete
- Go back to Supabase SQL Editor
- Re-run the schema.sql file

### Website shows error after deployment
- Click on the deployment in Vercel
- Check the "Logs" tab to see what went wrong
- Usually it's a missing environment variable

### Changes I make don't appear on the live site
- In Vercel dashboard, click "Deployments"
- Click "Redeploy" to push changes
- Or: Push changes to GitHub and Vercel auto-deploys

---

## Making Updates

### To Update Content:
1. Log into admin panel: `your-url.vercel.app/admin/login`
2. Update festivals, status, etc.
3. Changes appear immediately on the live site!

### To Update Code:
1. Make changes in VS Code
2. In GitHub Desktop: 
   - Write a commit message (e.g., "Updated header color")
   - Click "Commit to main"
   - Click "Push origin"
3. Vercel automatically deploys your changes in ~2 minutes

---

## Getting Help

### If you get stuck:

1. **Check the error message** - it usually tells you what's wrong
2. **Vercel Logs**: Click on your deployment → "Logs" tab
3. **Supabase Logs**: Database section → "Logs"
4. **Google the error** - add "Next.js" or "Vercel" to your search
5. **Vercel Community**: https://github.com/vercel/next.js/discussions

---

## What's Next?

Now that your site is live:

1. ✅ **Change admin password** (in admin panel)
2. ✅ **Add real festival data** (replace the sample festivals)
3. ✅ **Test on mobile** (open site on your phone)
4. ✅ **Add booking widgets** (paste embed code in admin)
5. ✅ **Share the link** with your team!

---

## You Did It! 🎉

You just:
- Set up a modern web application
- Deployed it to the internet
- Created a database
- Got a live website

All without any previous experience. That's impressive!

**Your website is live and ready to use.**
