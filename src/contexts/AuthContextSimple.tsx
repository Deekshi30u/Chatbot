import React, { createContext, useContext, useReducer, useEffect } from 'react';
import { User, AuthState } from '../types';

interface AuthContextType extends AuthState {
  signIn: (email: string, password: string) => Promise<void>;
  signUp: (email: string, password: string) => Promise<void>;
  signOut: () => void;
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
        const savedUser = localStorage.getItem('user');
        if (savedUser) {
          const user = JSON.parse(savedUser);
          dispatch({ type: 'SIGN_IN_SUCCESS', payload: user });
        } else {
          dispatch({ type: 'SIGN_IN_ERROR' });
        }
      } catch (error) {
        dispatch({ type: 'SIGN_IN_ERROR' });
      }
    };

    checkAuth();
  }, []);

  const signIn = async (email: string, password: string) => {
    dispatch({ type: 'SIGN_IN_START' });
    
    try {
      // Mock authentication for development
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      const user: User = {
        id: 'user_' + Date.now(),
        email,
        createdAt: new Date().toISOString(),
      };
      
      localStorage.setItem('user', JSON.stringify(user));
      dispatch({ type: 'SIGN_IN_SUCCESS', payload: user });
    } catch (error) {
      dispatch({ type: 'SIGN_IN_ERROR' });
      throw error;
    }
  };

  const signUp = async (email: string, password: string) => {
    dispatch({ type: 'SIGN_IN_START' });
    
    try {
      // Mock signup for development
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      const user: User = {
        id: 'user_' + Date.now(),
        email,
        createdAt: new Date().toISOString(),
      };
      
      localStorage.setItem('user', JSON.stringify(user));
      dispatch({ type: 'SIGN_IN_SUCCESS', payload: user });
    } catch (error) {
      dispatch({ type: 'SIGN_IN_ERROR' });
      throw error;
    }
  };

  const signOut = () => {
    localStorage.removeItem('user');
    dispatch({ type: 'SIGN_OUT' });
  };

  return (
    <AuthContext.Provider value={{ ...state, signIn, signUp, signOut }}>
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
