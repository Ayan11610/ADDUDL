// Access the auth state and actions (signIn, signOut) from AuthProvider.
import { useContext } from 'react';
import { AuthContext } from './authContext.js';

export default function useAuth() {
  return useContext(AuthContext);
}
