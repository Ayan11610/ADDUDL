// Shared auth state: the signed-in user from GET /me, or null.
import { createContext } from 'react';

export const AuthContext = createContext(null);
