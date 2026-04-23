# AuraBlog - AI-Powered Blogging Platform

A production-ready, full-stack blogging platform where AI automatically summarizes your content. Built with **Next.js 15**, **Supabase**, and **Google Gemini AI**.

## ✨ Core Features

- **🤖 AI Auto-Summaries**: Every post gets a professional 200-word summary generated instantly using Google Gemini 1.5 Flash.
- **🔐 Role-Based Access Control (RBAC)**:
  - **Admin**: Full platform oversight, edit/delete any post or comment.
  - **Author**: Create posts, manage own content, and engage with comments.
  - **Viewer**: Browse articles, read AI summaries, and leave feedback.
- **🔍 Intelligent Search**: Real-time debounced search for fast article discovery.
- **📄 Server-Side Pagination**: High performance even with thousands of articles.
- **💬 Engagement System**: Threaded comments with moderation capabilities.
- **🎨 Premium UI/UX**: Dark-mode first, glassmorphic design, smooth animations, and responsive layouts.

## 🛠️ Tech Stack

- **Frontend**: Next.js 15 (App Router), Tailwind CSS 4, Lucide Icons
- **Backend**: Next.js Server Actions & API Routes
- **Database**: Supabase (PostgreSQL)
- **Auth**: Supabase Auth (with custom Role Triggers)
- **AI**: Google Generative AI (Gemini 1.5 Flash)
- **Deployment**: Vercel-ready

## 🚀 Getting Started

### 1. Prerequisites
- Node.js 18+
- Supabase Project (URL & Anon Key)
- Google AI Studio API Key (Gemini)

### 2. Environment Configuration
Create a `.env.local` file and add:
```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
GOOGLE_AI_API_KEY=your_google_ai_api_key
```

### 3. Database Setup
Run the `schema.sql` script in your Supabase SQL Editor. This will:
- Create the `users`, `posts`, and `comments` tables.
- Set up **Row Level Security (RLS)** for all roles.
- Configure the **Auth Trigger** to sync users automatically.

### 4. Installation & Run
```bash
npm install
npm run dev
```

## 🤖 AI Integration Details

This project uses **Gemini 1.5 Flash** for its speed and efficiency.
- **Optimization**: Summaries are generated **only once** during the `createPost` server action and stored permanently.
- **Stability**: Uses a robust `fetch`-based integration to ensure maximum uptime and bypass common SDK limitations.
- **Reliability**: If the AI fails, the post is still saved, and authors can manually trigger a regeneration from their dashboard.

## 📦 Deployment Guide

### Vercel Deployment
1. Push your code to GitHub/GitLab/Bitbucket.
2. Import the project into Vercel.
3. In **Settings > Environment Variables**, add the three variables listed above.
4. Click **Deploy**.

## 📄 License
This project is licensed under the MIT License.
