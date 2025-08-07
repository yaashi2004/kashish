# 📄 ElevateCV - AI-Powered Resume Analysis

ElevateCV is a modern, AI-powered resume analysis platform that provides comprehensive feedback on resume quality, ATS compatibility, and personalized improvement suggestions. Built with React, TypeScript, and Supabase for a seamless user experience.

![ElevateCV](https://img.shields.io/badge/React-18.2.0-blue?style=for-the-badge&logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue?style=for-the-badge&logo=typescript)
![Vite](https://img.shields.io/badge/Vite-5.0-orange?style=for-the-badge&logo=vite)
![Supabase](https://img.shields.io/badge/Supabase-2.38.4-green?style=for-the-badge&logo=supabase)
![Tailwind](https://img.shields.io/badge/Tailwind-3.3-blue?style=for-the-badge&logo=tailwind-css)

## ✨ Features

- **🤖 AI-Powered Analysis**: Advanced AI analysis of resume content, structure, and ATS compatibility
- **📊 ATS Compatibility Scoring**: Detailed feedback on how well your resume will perform with Applicant Tracking Systems
- **💡 Personalized Feedback**: Tailored recommendations based on job descriptions and industry standards
- **🔒 Secure File Storage**: Supabase-powered secure storage for user resumes
- **🎨 Modern UI/UX**: Beautiful, responsive design with excellent user experience
- **🔔 Real-time Notifications**: Instant feedback and status updates
- **📱 Mobile-Friendly**: Fully responsive design that works on all devices
- **⚡ Fast Performance**: Optimized with Vite for lightning-fast development and builds

## 🛠️ Tech Stack

- **Frontend**: React 18 with TypeScript
- **Styling**: Tailwind CSS
- **Build Tool**: Vite
- **Authentication**: Supabase Auth
- **Database**: Supabase PostgreSQL
- **Storage**: Supabase Storage
- **State Management**: Zustand
- **UI Components**: Lucide React Icons
- **File Upload**: React Dropzone
- **PDF Processing**: PDF.js

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ 
- npm or yarn
- Supabase account

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd Resume_Analyzer
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up Supabase**
   - Create a new Supabase project at [Supabase Console](https://supabase.com/)
   - Enable Email Authentication
   - Create the required database tables (see Database Setup below)
   - Get your Supabase URL and anon key

4. **Configure environment variables**
   ```bash
   cp env.example .env.local
   ```
   
   Edit `.env.local` and add your Supabase configuration:
   ```env
   VITE_SUPABASE_URL=your_supabase_project_url
   VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
   ```

5. **Run the development server**
   ```bash
   npm run dev
   ```

6. **Open your browser**
   Navigate to `http://localhost:5173`

## 🗄️ Database Setup

### 1. Create Tables

Run these SQL commands in your Supabase SQL Editor:

```sql
-- Create users table (extends auth.users)
CREATE TABLE public.users (
    id UUID REFERENCES auth.users(id) ON DELETE CASCADE PRIMARY KEY,
    email TEXT UNIQUE NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create resumes table
CREATE TABLE public.resumes (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
    file_name TEXT NOT NULL,
    file_url TEXT NOT NULL,
    job_details TEXT,
    status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'analyzing', 'completed')),
    feedback JSONB,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable Row Level Security
ALTER TABLE public.users ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.resumes ENABLE ROW LEVEL SECURITY;

-- Create RLS policies
CREATE POLICY "Users can view own profile" ON public.users
    FOR SELECT USING (auth.uid() = id);

CREATE POLICY "Users can update own profile" ON public.users
    FOR UPDATE USING (auth.uid() = id);

CREATE POLICY "Users can view own resumes" ON public.resumes
    FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own resumes" ON public.resumes
    FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own resumes" ON public.resumes
    FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "Users can delete own resumes" ON public.resumes
    FOR DELETE USING (auth.uid() = user_id);
```

### 2. Create Storage Bucket

1. Go to Storage in your Supabase dashboard
2. Create a new bucket called `resumes`
3. Set it to private
4. Add this storage policy:

```sql
-- Allow authenticated users to upload resumes
CREATE POLICY "Users can upload resumes" ON storage.objects
    FOR INSERT WITH CHECK (
        bucket_id = 'resumes' AND 
        auth.uid()::text = (storage.foldername(name))[1]
    );

-- Allow users to view their own resumes
CREATE POLICY "Users can view own resumes" ON storage.objects
    FOR SELECT USING (
        bucket_id = 'resumes' AND 
        auth.uid()::text = (storage.foldername(name))[1]
    );

-- Allow users to delete their own resumes
CREATE POLICY "Users can delete own resumes" ON storage.objects
    FOR DELETE USING (
        bucket_id = 'resumes' AND 
        auth.uid()::text = (storage.foldername(name))[1]
    );
```

## 🚀 Deployment

### Option 1: Deploy to Vercel (Recommended)

1. **Install Vercel CLI**
   ```bash
   npm install -g vercel
   ```

2. **Login to Vercel**
   ```bash
   vercel login
   ```

3. **Deploy**
   ```bash
   vercel --prod
   ```

4. **Set Environment Variables** in Vercel Dashboard:
   - Go to your project settings
   - Add environment variables:
     - `VITE_SUPABASE_URL`
     - `VITE_SUPABASE_ANON_KEY`

### Option 2: Deploy to Netlify

1. **Install Netlify CLI**
   ```bash
   npm install -g netlify-cli
   ```

2. **Build and Deploy**
   ```bash
   npm run build
   netlify deploy --prod --dir=dist
   ```

3. **Set Environment Variables** in Netlify Dashboard

### Option 3: Deploy to GitHub Pages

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

## 📁 Project Structure

```
src/
├── components/          # React components
│   ├── AuthPage.tsx    # Authentication page
│   ├── Dashboard.tsx   # Main dashboard
│   ├── UploadPage.tsx  # Resume upload page
│   ├── AnalysisPage.tsx # Analysis progress page
│   ├── ResumePage.tsx  # Results display page
│   ├── Summary.tsx     # Analysis summary component
│   ├── ATS.tsx         # ATS compatibility component
│   ├── Details.tsx     # Detailed feedback component
│   ├── ResumeCard.tsx  # Resume card component
│   └── LandingPage.tsx # Landing page
├── lib/                # Utility libraries
│   ├── supabase.ts     # Supabase configuration
│   ├── store.ts        # Zustand store
│   └── utils.ts        # Utility functions
├── types/              # TypeScript type definitions
└── index.css           # Global styles
```

## 🎯 Usage

### For Users

1. **Sign Up/Login**: Create an account or sign in with email and password
2. **Upload Resume**: Upload your PDF resume with job details
3. **Get Analysis**: Receive comprehensive AI-powered feedback
4. **Review Results**: View detailed scores and improvement suggestions
5. **Track Progress**: Monitor your resume improvements over time

### For Developers

The application uses a state-based routing system with the following views:
- `landing`: Landing page with app introduction
- `auth`: Authentication page (sign in/sign up)
- `dashboard`: Main dashboard showing user's resumes
- `upload`: Resume upload form
- `analysis`: Analysis progress page
- `resume`: Detailed analysis results

## 🔧 Available Scripts

```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run preview      # Preview production build
npm run lint         # Run ESLint
npm run deploy       # Build and prepare for deployment
```

## 🎨 Key Features

### Authentication
- Secure email/password authentication via Supabase
- User-specific data isolation
- Automatic session management

### File Management
- Secure PDF upload and storage
- User-specific file organization
- Automatic file cleanup

### AI Analysis
- ATS compatibility scoring
- Content quality assessment
- Structure and formatting analysis
- Skills alignment evaluation
- Personalized improvement suggestions

### User Experience
- Real-time notifications
- Loading states and progress indicators
- Responsive design for all devices
- Intuitive navigation and workflows

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Support

For support, email support@elevatecv.com or create an issue in the repository.

## 🗺️ Roadmap

- [ ] Integration with real AI services (OpenAI, Claude, etc.)
- [ ] Resume template library
- [ ] Export functionality
- [ ] Team collaboration features
- [ ] Advanced analytics dashboard
- [ ] Multi-language support
- [ ] API for third-party integrations
- [ ] Resume comparison tools
- [ ] Job matching recommendations

## 🙏 Acknowledgments

- Built with [React](https://reactjs.org/)
- Styled with [Tailwind CSS](https://tailwindcss.com/)
- Powered by [Supabase](https://supabase.com/)
- Icons from [Lucide React](https://lucide.dev/)
- PDF processing with [PDF.js](https://mozilla.github.io/pdf.js/)

---

**Made with ❤️ for job seekers everywhere** 