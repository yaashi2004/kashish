import { create } from 'zustand';
import { supabase } from './supabase';
import { User, Resume, Feedback } from '@/types';
import { generateUUID } from './utils';

interface AuthState {
  user: User | null;
  isLoading: boolean;
  error: string | null;
  isAuthenticated: boolean;
}

interface ResumeState {
  resumes: Resume[];
  currentResume: Resume | null;
}

interface UIState {
  currentView: 'landing' | 'auth' | 'dashboard' | 'upload' | 'analysis' | 'resume';
  notifications: Array<{ id: string; message: string; type: 'success' | 'error' | 'info' }>;
}

interface Store extends AuthState, ResumeState, UIState {
  // Auth actions
  signIn: (email: string, password: string) => Promise<void>;
  signUp: (email: string, password: string, displayName: string) => Promise<void>;
  signOut: () => Promise<void>;
  initAuth: () => void;
  
  // Resume actions
  uploadResume: (file: File, jobDetails: string) => Promise<void>;
  loadResumes: () => Promise<void>;
  deleteResume: (resumeId: string) => Promise<void>;
  setCurrentResume: (resume: Resume | null) => void;

  // UI actions
  setCurrentView: (view: Store['currentView']) => void;
  addNotification: (message: string, type: 'success' | 'error' | 'info') => void;
  removeNotification: (id: string) => void;
  
  // Helper function for simulation
  simulateAnalysis: (resumeId: string) => void;
}

export const useStore = create<Store>((set, get) => ({
  // Initial state
  user: null,
  isLoading: true,
  error: null,
  isAuthenticated: false,
  resumes: [],
  currentResume: null,
  currentView: 'landing',
  notifications: [],

  // Auth actions
  signIn: async (email: string, password: string) => {
    set({ isLoading: true, error: null });
    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (error) throw error;

      if (data.user) {
      const user: User = {
          id: data.user.id,
          email: data.user.email!,
          displayName: data.user.user_metadata?.display_name || undefined,
          photoURL: data.user.user_metadata?.avatar_url || undefined,
      };
      
      set({ 
        user, 
        isAuthenticated: true, 
        isLoading: false,
        currentView: 'dashboard'
      });
      
      get().loadResumes();
      }
    } catch (error: any) {
      set({ 
        error: error.message || 'Sign in failed', 
        isLoading: false 
      });
    }
  },

  signUp: async (email: string, password: string, displayName: string) => {
    set({ isLoading: true, error: null });
    try {
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: {
            display_name: displayName,
          }
        }
      });

      if (error) throw error;

      if (data.user) {
      const user: User = {
          id: data.user.id,
          email: data.user.email!,
        displayName,
      };
      
        // Note: Supabase automatically creates user in auth.users table
        // No need to manually create user profile
      
      set({ 
        user, 
        isAuthenticated: true, 
        isLoading: false,
        currentView: 'dashboard'
      });
      
      get().loadResumes();
      }
    } catch (error: any) {
      set({ 
        error: error.message || 'Sign up failed', 
        isLoading: false 
      });
    }
  },

  signOut: async () => {
    set({ isLoading: true });
    try {
      const { error } = await supabase.auth.signOut();
      if (error) throw error;

      // Clear local storage to ensure fresh state
      localStorage.clear();
      sessionStorage.clear();

      set({ 
        user: null, 
        isAuthenticated: false, 
        isLoading: false,
        resumes: [],
        currentResume: null,
        currentView: 'landing'
      });
    } catch (error: any) {
      set({ 
        error: error.message || 'Sign out failed', 
        isLoading: false 
      });
    }
  },

  initAuth: () => {
    // Get initial session
    supabase.auth.getSession().then(({ data: { session } }: any) => {
      if (session?.user) {
        const user: User = {
          id: session.user.id,
          email: session.user.email!,
          displayName: session.user.user_metadata?.display_name || undefined,
          photoURL: session.user.user_metadata?.avatar_url || undefined,
        };
        
        set({ 
          user, 
          isAuthenticated: true, 
          isLoading: false,
          currentView: 'dashboard'
        });
        
        get().loadResumes();
      } else {
        set({ 
          user: null, 
          isAuthenticated: false, 
          isLoading: false,
          currentView: 'landing'
        });
      }
    });

    // Listen for auth changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      async (event: any, session: any) => {
        if (event === 'SIGNED_IN' && session?.user) {
          const user: User = {
            id: session.user.id,
            email: session.user.email!,
            displayName: session.user.user_metadata?.display_name || undefined,
            photoURL: session.user.user_metadata?.avatar_url || undefined,
          };

          set({ 
            user, 
            isAuthenticated: true, 
            isLoading: false,
            currentView: 'dashboard'
          });

          get().loadResumes();
        } else if (event === 'SIGNED_OUT') {
          set({ 
            user: null, 
            isAuthenticated: false, 
            isLoading: false,
            resumes: [],
            currentResume: null,
            currentView: 'landing'
          });
        }
      }
    );

    return () => subscription.unsubscribe();
  },

  // Resume actions
  uploadResume: async (file: File, jobDetails: string) => {
    const { user } = get();
    if (!user) throw new Error('User not authenticated');

    // Verify user exists in auth system
    const { data: { user: authUser }, error: authError } = await supabase.auth.getUser();
    if (authError || !authUser) {
      throw new Error('User authentication verification failed');
    }
    
    // Check if the user ID matches
    if (authUser.id !== user.id) {
      // Update local user with correct auth user data
      const updatedUser: User = {
        id: authUser.id,
        email: authUser.email!,
        displayName: authUser.user_metadata?.display_name || undefined,
        photoURL: authUser.user_metadata?.avatar_url || undefined,
      };
      set({ user: updatedUser });
      // Use the correct user ID for the upload
      user.id = authUser.id;
    }

    set({ isLoading: true, error: null });
    
    try {
      const resumeId = generateUUID();
      const fileName = `${resumeId}_${file.name}`;
      const filePath = `${user.id}/${fileName}`;

      // Upload file to Supabase Storage
      const { error: uploadError } = await supabase.storage
        .from('resumes')
        .upload(filePath, file);

      if (uploadError) throw uploadError;

      // Get file URL
      const { data: { publicUrl } } = supabase.storage
        .from('resumes')
        .getPublicUrl(filePath);

      // Create resume record in database
      const { error: dbError } = await supabase
        .from('resumes')
        .insert({
          id: resumeId,
          user_id: user.id,
          file_name: file.name,
          file_url: publicUrl,
          job_details: jobDetails,
          status: 'uploaded',
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
        });

      if (dbError) {
        console.error('Database insert error:', dbError);
        throw dbError;
      }

      // Create local resume object for state
      const resume: Resume = {
        id: resumeId,
        userId: user.id,
        fileName: file.name,
        fileUrl: publicUrl,
        jobDetails,
        status: 'uploaded',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };

      // Update local state
      set(state => ({
        resumes: [resume, ...state.resumes],
        currentResume: resume,
        currentView: 'analysis',
        isLoading: false
      }));

      // Simulate analysis process
      setTimeout(() => {
        get().simulateAnalysis(resumeId);
      }, 2000);

    } catch (error: any) {
      set({ 
        error: error.message || 'Upload failed', 
        isLoading: false 
      });
    }
  },

  loadResumes: async () => {
    const { user } = get();
    if (!user || !user.id) {
      console.log('No user or user.id found, skipping loadResumes');
      return;
    }

    try {
      const { data, error } = await supabase
        .from('resumes')
        .select('*')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false });

      if (error) throw error;

      // Convert snake_case to camelCase for frontend
      const resumes = (data || []).map((resume: any) => ({
        id: resume.id,
        userId: resume.user_id,
        fileName: resume.file_name,
        fileUrl: resume.file_url,
        jobDetails: resume.job_details,
        status: resume.status,
        createdAt: resume.created_at,
        updatedAt: resume.updated_at,
        feedback: resume.feedback
      }));

      set({ resumes });

      // Check for resumes stuck in analyzing status and complete them
      const analyzingResumes = resumes.filter((r: Resume) => r.status === 'analyzing');
      analyzingResumes.forEach((resume: Resume) => {
        get().simulateAnalysis(resume.id);
      });

    } catch (error: any) {
      console.error('Error loading resumes:', error);
    }
  },

  deleteResume: async (resumeId: string) => {
    const { user } = get();
    if (!user) return;

    try {
      // Get the resume first to get the filename
      const resume = get().resumes.find(r => r.id === resumeId);
      if (!resume) return;

      // Delete from database
      const { error: dbError } = await supabase
        .from('resumes')
        .delete()
        .eq('id', resumeId)
        .eq('user_id', user.id);

      if (dbError) throw dbError;

      // Delete from storage - extract filename from fileUrl
      const fileName = resume.fileName;
      const filePath = `${user.id}/${fileName}`;
      
      const { error: storageError } = await supabase.storage
        .from('resumes')
        .remove([filePath]);

      if (storageError) throw storageError;
      
      // Update local state
      set(state => ({
        resumes: state.resumes.filter(r => r.id !== resumeId),
        currentResume: state.currentResume?.id === resumeId ? null : state.currentResume
      }));

    } catch (error: any) {
      set({ error: error.message || 'Delete failed' });
    }
  },

  setCurrentResume: (resume: Resume | null) => {
    set({ currentResume: resume });
  },

  // UI actions
  setCurrentView: (view: Store['currentView']) => {
    set({ currentView: view });
  },

  addNotification: (message: string, type: 'success' | 'error' | 'info') => {
    const id = generateUUID();
    set(state => ({
      notifications: [...state.notifications, { id, message, type }]
    }));
    
    // Auto remove after 5 seconds
    setTimeout(() => {
      get().removeNotification(id);
    }, 5000);
  },
  
  removeNotification: (id: string) => {
    set(state => ({
      notifications: state.notifications.filter(n => n.id !== id)
    }));
  },
  
  // Helper function for simulation
  simulateAnalysis: async (resumeId: string) => {
    const { user } = get();
    if (!user) return;

    // Update status to analyzing in database
    const { error: analyzingError } = await supabase
      .from('resumes')
      .update({ 
        status: 'analyzing',
        updated_at: new Date().toISOString()
      })
      .eq('id', resumeId)
      .eq('user_id', user.id);

    if (analyzingError) {
      console.error('Error updating status to analyzing:', analyzingError);
      return;
    }

    // Update local state
    set(state => ({
      resumes: state.resumes.map(r => 
        r.id === resumeId 
          ? { ...r, status: 'analyzing' }
          : r
      )
    }));

    // Simulate analysis delay
    setTimeout(async () => {
      const feedback = {
        atsScore: Math.floor(Math.random() * 30) + 70, // 70-100
        contentScore: Math.floor(Math.random() * 30) + 70,
        structureScore: Math.floor(Math.random() * 30) + 70,
        overallScore: Math.floor(Math.random() * 30) + 70,
        suggestions: [
          'Add more quantifiable achievements',
          'Improve keyword optimization for ATS',
          'Consider adding a skills section',
          'Use action verbs to start bullet points',
          'Include relevant certifications'
        ]
      };

      // Update status to completed in database
      const { error: completedError } = await supabase
        .from('resumes')
        .update({ 
          status: 'completed',
          feedback: feedback,
          updated_at: new Date().toISOString()
        })
        .eq('id', resumeId)
        .eq('user_id', user.id);

      if (completedError) {
        console.error('Error updating status to completed:', completedError);
        return;
      }

      // Update local state
      const existingResume = get().resumes.find(r => r.id === resumeId);
      if (!existingResume) return;

      const updatedResume: Resume = {
        ...existingResume,
        status: 'completed' as const,
        feedback: feedback
      };

      set(state => ({
        resumes: state.resumes.map(r => 
          r.id === resumeId 
            ? updatedResume
            : r
        ),
        currentResume: updatedResume,
        currentView: 'resume'
      }));


    }, 3000);
  }
})); 