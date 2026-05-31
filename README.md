# AI Ads — Website

Premium AI-powered advertising agency website. White theme, bold typography, clean design.

## 🚀 Quick Start

```bash
npm install
npm run dev
```
Open: http://localhost:3000

## 📹 Adding Your Videos

Open `src/components/sections/Portfolio.tsx` and edit the `projects` array at the top.

**For Google Drive videos:**
1. Open your video in Google Drive
2. Click Share → "Anyone with the link"
3. Copy the link (looks like: `https://drive.google.com/file/d/XXXXX/view`)
4. Paste into `videoUrl` field

**For YouTube videos:**
- Paste YouTube URL into `videoUrl`

**Example:**
```js
{
  id: 1,
  title: 'Fashion Brand Ad',
  category: 'Video Ad',
  videoUrl: 'https://drive.google.com/file/d/YOUR_FILE_ID/view',
  thumbnail: '', // leave blank or add image path
  description: 'High-converting fashion ad',
},
```

## 📞 Contact Info Already Set
- WhatsApp: +91 74181 89588
- Email: mohairshu0000@gmail.com
- Instagram: @ai_____ads

## 🚀 Deploy to Vercel (Free)

```bash
npm install -g vercel
vercel
```
Or go to [vercel.com](https://vercel.com), connect GitHub, import this project — done!

## 📁 Key Files
- `src/app/page.tsx` — Main page
- `src/components/sections/Portfolio.tsx` — Add your videos here
- `src/components/sections/Hero.tsx` — Hero section
- `src/styles/globals.css` — Colors & fonts

---
*Built for AI Ads — Tamil Nadu, India* ✦
