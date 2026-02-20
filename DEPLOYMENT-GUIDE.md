# 🚀 UNITECH Project Deployment Guide

## तुमचा project online कसा करायचा

---

## ✅ Option 1: GitHub Pages (Recommended)

### Step 1: GitHub Account बनवा
- https://github.com वर जा
- Sign up करा (free)

### Step 2: New Repository बनवा
- "New" button दाबा
- Repository name: `unitech-chatbot`
- Public निवडा
- "Create repository" दाबा

### Step 3: Files Upload करा
- "uploading an existing file" link दाबा
- सर्व files select करा:
  - index.html
  - question.html
  - bot.js
  - style.css
  - test-voice.html
  - voice-setup.html
  - eraAiFace.png
  - eraWithoutTalk.gif
  - logo.png
- "Commit changes" दाबा

### Step 4: GitHub Pages Enable करा
- Repository Settings मध्ये जा
- "Pages" section शोधा
- Source: "main" branch निवडा
- "Save" दाबा

### Step 5: तुमची Link मिळेल
```
https://yourusername.github.io/unitech-chatbot/
```

**✅ फायदे:**
- पूर्णपणे Free
- कायमची link
- Fast loading
- SSL certificate (https)

---

## ✅ Option 2: Netlify (Easiest)

### Step 1: Netlify Account
- https://www.netlify.com वर जा
- Sign up करा (free)

### Step 2: Deploy
- "Add new site" → "Deploy manually"
- तुमचा project folder drag & drop करा
- 2 minutes मध्ये live होईल

### Step 3: तुमची Link
```
https://your-site-name.netlify.app
```

**✅ फायदे:**
- सर्वात सोपा
- Instant deployment
- Custom domain free

---

## ✅ Option 3: Vercel

### Step 1: Vercel Account
- https://vercel.com वर जा
- GitHub ने sign up करा

### Step 2: Import Project
- "New Project" दाबा
- GitHub repository select करा
- "Deploy" दाबा

### Step 3: तुमची Link
```
https://unitech-chatbot.vercel.app
```

---

## ✅ Option 4: InfinityFree (PHP Support)

### Step 1: Account बनवा
- https://infinityfree.net वर जा
- Free hosting sign up करा

### Step 2: Upload Files
- File Manager उघडा
- `htdocs` folder मध्ये files upload करा

### Step 3: तुमची Link
```
http://yourusername.infinityfreeapp.com
```

---

## 📱 Quick Deploy Commands (GitHub)

तुमच्या project folder मध्ये terminal उघडा:

```bash
# Git initialize करा
git init

# Files add करा
git add .

# Commit करा
git commit -m "Initial commit"

# GitHub repository जोडा
git remote add origin https://github.com/yourusername/unitech-chatbot.git

# Push करा
git branch -M main
git push -u origin main
```

---

## 🔧 Important Files Check

Deploy करण्यापूर्वी check करा:

✅ index.html - Main page
✅ question.html - Chat page
✅ bot.js - JavaScript
✅ style.css - Styling
✅ eraAiFace.png - Avatar image
✅ eraWithoutTalk.gif - Talking animation
✅ logo.png - Logo image

---

## 🌐 Custom Domain (Optional)

तुमची स्वतःची domain name हवी असेल तर:

1. Domain खरेदी करा (GoDaddy, Namecheap)
2. Netlify/Vercel मध्ये custom domain add करा
3. DNS settings update करा

Example: `https://unitechcec.com`

---

## ⚠️ Common Issues

### Issue 1: Images दिसत नाहीत
**Solution:** File names case-sensitive आहेत
- `eraAiFace.png` (correct)
- `eraaiface.png` (wrong)

### Issue 2: Voice काम करत नाही
**Solution:** HTTPS हवं speech recognition साठी
- GitHub Pages/Netlify automatically HTTPS देतात

### Issue 3: Links काम करत नाहीत
**Solution:** Relative paths वापरा
- `href="question.html"` ✅
- `href="/question.html"` ❌

---

## 📞 Support

Problems असतील तर:
- GitHub Issues: https://github.com/yourusername/unitech-chatbot/issues
- Email: founitechcec10@gmail.com
- WhatsApp: +91 96578 98382

---

## 🎉 Deployment Checklist

- [ ] GitHub account बनवलं
- [ ] Repository बनवलं
- [ ] Files upload केले
- [ ] GitHub Pages enable केलं
- [ ] Link test केली
- [ ] Mobile वर test केलं
- [ ] Voice test केलं
- [ ] All buttons काम करतात
- [ ] Images load होतात

---

**🚀 तुमचा UNITECH Chatbot आता online आहे!**

Share करा: `https://yourusername.github.io/unitech-chatbot/`
