# 🎈 Quick Launch Checklist

Print this out and check off each step as you go!

---

## ☑️ PREPARATION (10 minutes)

- [ ] Downloaded **wa-balloon-festivals.zip**
- [ ] Extracted/unzipped the folder
- [ ] Installed **Node.js** from https://nodejs.org/
  - [ ] Verified: Opened Terminal/Command Prompt and typed `node --version`
- [ ] Installed **VS Code** from https://code.microsoft.com/ (optional)

---

## ☑️ GITHUB SETUP (10 minutes)

- [ ] Created account at https://github.com/
- [ ] Verified email
- [ ] Installed **GitHub Desktop** from https://desktop.github.com/
- [ ] Signed into GitHub Desktop
- [ ] Added `wa-balloon-festivals` folder to GitHub Desktop
- [ ] Published repository to GitHub
  - Repository name: `wa-balloon-festivals`
  - Set to Private

---

## ☑️ DATABASE SETUP (10 minutes)

- [ ] Created account at https://supabase.com/
- [ ] Created new project:
  - Name: `wa-balloon-festivals`
  - Password: _________________ (SAVE THIS!)
  - Region: _________________
- [ ] Waited for project to initialize (~2 min)
- [ ] Opened SQL Editor in Supabase
- [ ] Copied all of `schema.sql` from project folder
- [ ] Pasted into Supabase SQL Editor
- [ ] Clicked "Run" - saw success messages
- [ ] Got connection string:
  - Settings → Database → Connection string → URI
  - Copied full string
  - Saved it here: _________________________________

---

## ☑️ VERCEL DEPLOYMENT (10 minutes)

- [ ] Created account at https://vercel.com/
- [ ] Signed up with GitHub
- [ ] Clicked "Add New" → "Project"
- [ ] Imported `wa-balloon-festivals` from GitHub
- [ ] Added Environment Variables:
  
  **DATABASE_URL**
  - [ ] Pasted Supabase connection string
  - [ ] Replaced [YOUR-PASSWORD] with actual password
  
  **JWT_SECRET**
  - [ ] Generated random 32+ character password
  - [ ] Pasted it
  
  **NODE_ENV**
  - [ ] Set to: `production`

- [ ] Clicked "Deploy"
- [ ] Waited for deployment (~2-3 min)
- [ ] Saw "Congratulations!" screen

---

## ☑️ VERIFICATION (5 minutes)

- [ ] Copied my Vercel URL: _________________________________
- [ ] Tested home page: Works ✓
- [ ] Tested `/festivals`: Shows festivals ✓
- [ ] Tested `/glows`: Shows glows ✓
- [ ] Tested `/admin/login`: 
  - Email: `admin@seattleballooning.com`
  - Password: `admin123`
  - Logged in successfully ✓

---

## ☑️ SECURITY (5 minutes)

- [ ] Logged into admin panel
- [ ] Changed admin password from `admin123`
- [ ] New password: _________________ (SAVE THIS!)
- [ ] Logged out and back in with new password to verify

---

## ☑️ CUSTOMIZATION (Optional)

- [ ] Added real festival data
- [ ] Updated festival dates
- [ ] Added booking embed codes
- [ ] Tested on mobile device
- [ ] Shared URL with team

---

## ☑️ CUSTOM DOMAIN (Optional, 15 minutes)

- [ ] Own a domain: _________________________________
- [ ] In Vercel: Settings → Domains
- [ ] Added subdomain: `festivals.mydomain.com`
- [ ] Got DNS records from Vercel
- [ ] Added DNS records to my registrar:
  - [ ] Added CNAME record
  - [ ] Waited for DNS propagation
- [ ] Verified custom domain works

---

## 🎉 SUCCESS!

**My live website:** _________________________________

**Admin login:** _________________________________/admin/login

**Admin credentials:**
- Email: _________________________________
- Password: _________________________________

---

## 📞 SUPPORT RESOURCES

If something doesn't work:

1. **Check Vercel Logs**: Project → Deployments → Click latest → Logs tab
2. **Check Supabase**: Database section → verify tables exist
3. **Restart**: 
   - Re-run schema.sql in Supabase
   - Redeploy in Vercel
4. **Environment Variables**: 
   - Vercel → Settings → Environment Variables
   - Make sure all 3 are set correctly

---

## 📝 NOTES

Use this space for your own notes:

_________________________________________________________________

_________________________________________________________________

_________________________________________________________________

_________________________________________________________________

---

**Date completed:** _________________

**Total time:** _________ minutes

**Feeling:** 😃 Great | 😐 Okay | 😫 Need help
