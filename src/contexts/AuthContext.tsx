import React, { createContext, useContext, useReducer, useEffect } from 'react';
import { NhostClient } from 'nhost-js-sdk';
import { User, AuthState } from '../types';

// Initialize Nhost client
const nhost = new NhostClient({
  subdomain: import.meta.env.VITE_NHOST_SUBDOMAIN || 'localhost',
  region: import.meta.env.VITE_NHOST_REGION || 'local',
});

interface AuthContextType extends AuthState {
  signIn: (email: string, password: string) => Promise<void>;
  signUp: (email: string, password: string) => Promise<void>;
  signOut: () => void;
  getAccessToken: () => string | null;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

type AuthAction = 
  | { type: 'SIGN_IN_START' }
  | { type: 'SIGN_IN_SUCCESS'; payload: User }
  | { type: 'SIGN_IN_ERROR' }
  | { type: 'SIGN_OUT' };

const authReducer = (state: AuthState, action: AuthAction): AuthState => {
  switch (action.type) {
    case 'SIGN_IN_START':
      return { ...state, isLoading: true };
    case 'SIGN_IN_SUCCESS':
      return { 
        user: action.payload, 
        isAuthenticated: true, 
        isLoading: false 
      };
    case 'SIGN_IN_ERROR':
      return { 
        user: null, 
        isAuthenticated: false, 
        isLoading: false 
      };
    case 'SIGN_OUT':
      return { 
        user: null, 
        isAuthenticated: false, 
        isLoading: false 
      };
    default:
      return state;
  }
};

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(authReducer, {
    user: null,
    isAuthenticated: false,
    isLoading: true,
  });

  useEffect(() => {
    // Check for existing session
    const checkAuth = async () => {
      try {
        const session = nhost.auth.getSession();
        if (session) {
          const user: User = {
            id: session.user.id,
            email: session.user.email || '',
            createdAt: session.user.createdAt || new Date().toISOString(),
          };
          dispatch({ type: 'SIGN_IN_SUCCESS', payload: user });
        } else {
          dispatch({ type: 'SIGN_IN_ERROR' });
        }
      } catch (error) {
        dispatch({ type: 'SIGN_IN_ERROR' });
      }
    };

    // Listen for auth state changes
    const unsubscribe = nhost.auth.onAuthStateChanged((event, session) => {
      if (event === 'SIGNED_IN' && session) {
        const user: User = {
          id: session.user.id,
          email: session.user.email || '',
          createdAt: session.user.createdAt || new Date().toISOString(),
        };
        dispatch({ type: 'SIGN_IN_SUCCESS', payload: user });
      } else if (event === 'SIGNED_OUT') {
        dispatch({ type: 'SIGN_OUT' });
      }
    });

    checkAuth();
    return unsubscribe;
  }, []);

  const signIn = async (email: string, password: string) => {
    dispatch({ type: 'SIGN_IN_START' });
    
    try {
      const { error } = await nhost.auth.signIn({
        email,
        password,
      });
      
      if (error) {
        throw new Error(error.message);
      }
      
      // Auth state change will be handled by the listener
    } catch (error) {
      dispatch({ type: 'SIGN_IN_ERROR' });
      throw error;
    }
  };

  const signUp = async (email: string, password: string) => {
    dispatch({ type: 'SIGN_IN_START' });
    
    try {
      const { error } = await nhost.auth.signUp({
        email,
        password,
      });
      
      if (error) {
        throw new Error(error.message);
      }
      
      // For development, auto-sign in after signup
      if (import.meta.env.DEV) {
        await signIn(email, password);
      }
    } catch (error) {
      dispatch({ type: 'SIGN_IN_ERROR' });
      throw error;
    }
  };

  const signOut = async () => {
    try {
      await nhost.auth.signOut();
      // Auth state change will be handled by the listener
    } catch (error) {
      console.error('Sign out error:', error);
    }
  };

  const getAccessToken = () => {
    return nhost.auth.getAccessToken();
  };

  return (
    <AuthContext.Provider value={{ ...state, signIn, signUp, signOut, getAccessToken }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};