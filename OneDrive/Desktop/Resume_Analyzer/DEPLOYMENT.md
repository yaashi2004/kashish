# 🚀 Deployment Guide - ElevateCV

This guide provides detailed instructions for deploying ElevateCV to various platforms.

## 📋 Pre-Deployment Checklist

- [ ] Supabase project is set up and configured
- [ ] Database tables are created with proper RLS policies
- [ ] Storage bucket is configured with policies
- [ ] Environment variables are ready
- [ ] Application builds successfully locally

## 🔧 Build the Application

First, ensure your application builds correctly:

```bash
# Install dependencies
npm install

# Build for production
npm run build

# Test the build locally
npm run preview
```

## 🌐 Deployment Options

### Option 1: Vercel (Recommended)

**Why Vercel?**
- Free tier with generous limits
- Automatic deployments from Git
- Built-in environment variable management
- Excellent performance and CDN
- Easy setup and configuration

#### Step-by-Step Deployment

1. **Install Vercel CLI**
   ```bash
   npm install -g vercel
   ```

2. **Login to Vercel**
   ```bash
   vercel login
   ```

3. **Deploy to Vercel**
   ```bash
   vercel --prod
   ```

4. **Configure Environment Variables**
   - Go to your Vercel dashboard
   - Navigate to your project
   - Go to Settings → Environment Variables
   - Add the following variables:
     ```
     VITE_SUPABASE_URL=https://your-project.supabase.co
     VITE_SUPABASE_ANON_KEY=your-anon-key-here
     ```

5. **Redeploy with Environment Variables**
   ```bash
   vercel --prod
   ```

#### Vercel Configuration

Create a `vercel.json` file in your project root:

```json
{
  "buildCommand": "npm run build",
  "outputDirectory": "dist",
  "framework": "vite",
  "rewrites": [
    {
      "source": "/(.*)",
      "destination": "/index.html"
    }
  ]
}
```

### Option 2: Netlify

**Why Netlify?**
- Free tier with good features
- Easy drag-and-drop deployment
- Built-in form handling
- Good for static sites

#### Step-by-Step Deployment

1. **Install Netlify CLI**
   ```bash
   npm install -g netlify-cli
   ```

2. **Login to Netlify**
   ```bash
   netlify login
   ```

3. **Build and Deploy**
   ```bash
   npm run build
   netlify deploy --prod --dir=dist
   ```

4. **Configure Environment Variables**
   - Go to your Netlify dashboard
   - Navigate to Site Settings → Environment Variables
   - Add your Supabase credentials

#### Netlify Configuration

The `public/_redirects` file is already configured for SPA routing.

### Option 3: GitHub Pages

**Why GitHub Pages?**
- Completely free
- Integrated with GitHub
- Good for open-source projects

#### Step-by-Step Deployment

1. **Add GitHub Pages dependency**
   ```bash
   npm install --save-dev gh-pages
   ```

2. **Update package.json**
   ```json
   {
     "scripts": {
       "predeploy": "npm run build",
       "deploy": "gh-pages -d dist"
     },
     "homepage": "https://yourusername.github.io/Resume_Analyzer"
   }
   ```

3. **Deploy**
   ```bash
   npm run deploy
   ```

4. **Configure GitHub Pages**
   - Go to your repository settings
   - Navigate to Pages
   - Set source to "gh-pages" branch

**Note:** GitHub Pages doesn't support environment variables easily. You'll need to use a different approach for environment variables.

### Option 4: Firebase Hosting

**Why Firebase Hosting?**
- Good integration with other Firebase services
- Fast CDN
- Easy SSL setup

#### Step-by-Step Deployment

1. **Install Firebase CLI**
   ```bash
   npm install -g firebase-tools
   ```

2. **Login to Firebase**
   ```bash
   firebase login
   ```

3. **Initialize Firebase**
   ```bash
   firebase init hosting
   ```

4. **Configure firebase.json**
   ```json
   {
     "hosting": {
       "public": "dist",
       "ignore": [
         "firebase.json",
         "**/.*",
         "**/node_modules/**"
       ],
       "rewrites": [
         {
           "source": "**",
           "destination": "/index.html"
         }
       ]
     }
   }
   ```

5. **Build and Deploy**
   ```bash
   npm run build
   firebase deploy
   ```

## 🔐 Environment Variables

### Required Variables

```env
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key-here
```

### How to Get Supabase Credentials

1. Go to your Supabase project dashboard
2. Navigate to Settings → API
3. Copy the Project URL and anon/public key
4. Add these to your hosting platform's environment variables

## 🗄️ Database Setup for Production

### 1. Supabase Configuration

Ensure your Supabase project has:

- [ ] Email authentication enabled
- [ ] Database tables created (see README.md)
- [ ] RLS policies configured
- [ ] Storage bucket created with policies

### 2. Domain Configuration

If you're using a custom domain:

1. Add your domain to Supabase Auth settings
2. Configure CORS if needed
3. Update any domain-specific configurations

## 🚨 Common Issues and Solutions

### Issue: Environment Variables Not Working

**Solution:**
- Ensure variables are prefixed with `VITE_`
- Redeploy after adding environment variables
- Check hosting platform's environment variable documentation

### Issue: Routing Not Working (404 on refresh)

**Solution:**
- Ensure SPA routing is configured
- Check `_redirects` file (Netlify)
- Verify `vercel.json` configuration (Vercel)

### Issue: Supabase Connection Errors

**Solution:**
- Verify environment variables are correct
- Check Supabase project status
- Ensure RLS policies are properly configured

### Issue: File Upload Not Working

**Solution:**
- Verify storage bucket exists
- Check storage policies
- Ensure user authentication is working

## 📊 Performance Optimization

### Build Optimization

The Vite configuration is already optimized with:

- Code splitting
- Tree shaking
- Minification
- Source map generation (disabled for production)

### Additional Optimizations

1. **Image Optimization**
   - Use WebP format where possible
   - Implement lazy loading
   - Optimize image sizes

2. **Bundle Analysis**
   ```bash
   npm install --save-dev vite-bundle-analyzer
   ```

3. **Caching Strategy**
   - Configure proper cache headers
   - Use CDN effectively

## 🔍 Monitoring and Analytics

### Recommended Tools

1. **Vercel Analytics** (if using Vercel)
2. **Google Analytics**
3. **Sentry** for error tracking
4. **Supabase Dashboard** for database monitoring

### Setup Instructions

1. **Google Analytics**
   - Create a Google Analytics account
   - Add tracking code to `index.html`

2. **Sentry**
   ```bash
   npm install @sentry/react @sentry/tracing
   ```

## 🔄 Continuous Deployment

### GitHub Actions (Recommended)

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy to Vercel

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - uses: actions/setup-node@v2
        with:
          node-version: '18'
      - run: npm ci
      - run: npm run build
      - uses: amondnet/vercel-action@v20
        with:
          vercel-token: ${{ secrets.VERCEL_TOKEN }}
          vercel-org-id: ${{ secrets.ORG_ID }}
          vercel-project-id: ${{ secrets.PROJECT_ID }}
          vercel-args: '--prod'
```

## 📞 Support

If you encounter issues during deployment:

1. Check the hosting platform's documentation
2. Review the error logs
3. Verify environment variables
4. Test locally with production build
5. Contact support or create an issue

## 🎉 Post-Deployment Checklist

- [ ] Application loads correctly
- [ ] Authentication works
- [ ] File uploads function
- [ ] Database operations work
- [ ] Environment variables are set
- [ ] SSL certificate is active
- [ ] Performance is acceptable
- [ ] Error monitoring is configured

---

**Happy Deploying! 🚀**
