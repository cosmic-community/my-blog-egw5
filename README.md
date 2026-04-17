# My Blog

![App Preview](https://imgix.cosmicjs.com/d1406c30-3a79-11f1-9726-45c31ed82ed5-autopilot-photo-1506905925346-21bda4d32df4-1776443030122.jpeg?w=1200&h=630&fit=crop&auto=format,compress)

A beautiful, modern blog built with Next.js 16 and Cosmic CMS. Features posts, authors, and categories with a clean, responsive design.

## Features

- 🏠 Beautiful homepage with featured posts
- 📝 Individual post pages with full content
- 👤 Author profile pages with their posts
- 🏷️ Category pages for browsing by topic
- 🖼️ Optimized images via Imgix
- 📱 Fully responsive design
- ⚡ Server-side rendering with Next.js 16
- 🎨 Modern UI with Tailwind CSS

## Clone this Project

Want to create your own version of this project with all the content and structure? Clone this Cosmic bucket and code repository to get started instantly:

[![Clone this Project](https://img.shields.io/badge/Clone%20this%20Project-29abe2?style=for-the-badge&logo=cosmic&logoColor=white)](https://app.cosmic-staging.com/projects/new?clone_bucket=69e25e5dcd8ff0e7f4065ec7&clone_repository=69e25f2ec196a3140ea9b0d0)

## Prompts

This application was built using the following prompts to generate the content structure and code:

### Content Model Prompt

> "Create content models for a blog with posts (including featured images, content, and tags), authors, and categories.
> 
> User instructions: A blog with posts, authors, and categories"

### Code Generation Prompt

> Build a Next.js application for a creative portfolio called "My Blog". The content is managed in Cosmic CMS with the following object types: authors, categories, posts. Create a beautiful, modern, responsive design with a homepage and pages for each content type.
> 
> User instructions: A blog with posts, authors, and categories

The app has been tailored to work with your existing Cosmic content structure and includes all the features requested above.

## Technologies Used

- **Next.js 16** - React framework with App Router
- **React 19** - UI library
- **TypeScript** - Type safety
- **Tailwind CSS** - Utility-first CSS
- **Cosmic SDK** - Content management
- **Imgix** - Image optimization

## Getting Started

### Prerequisites

- Node.js 18+ or Bun
- A Cosmic account with your bucket configured

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   bun install
   ```
3. Set up environment variables (see `.env.example`)
4. Run the development server:
   ```bash
   bun run dev
   ```

## Cosmic SDK Examples

### Fetching all posts with related data:
```typescript
const response = await cosmic.objects
  .find({ type: 'posts' })
  .props(['id', 'title', 'slug', 'metadata'])
  .depth(1)
```

### Fetching a single post by slug:
```typescript
const response = await cosmic.objects
  .findOne({ type: 'posts', slug })
  .depth(1)
```

## Cosmic CMS Integration

This blog uses three content types from your Cosmic bucket:
- **Posts**: Articles with featured images, content, tags, author, and category
- **Authors**: Writer profiles with bio, picture, email, and website
- **Categories**: Topic classifications with name and description

Read more at [Cosmic Docs](https://www.cosmicjs.com/docs).

## Deployment Options

### Vercel
1. Push to GitHub
2. Import in Vercel
3. Add environment variables
4. Deploy

### Netlify
1. Push to GitHub
2. Connect to Netlify
3. Set build command: `bun run build`
4. Add environment variables

<!-- README_END -->