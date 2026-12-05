// Registration (UC-02): the backend creates the Supabase account and the patient or doctor
// profile in one step, and Supabase sends the verification email.
import { apiFetch } from './client.js';

const post = (path, details) => apiFetch(path, { method: 'POST', body: JSON.stringify(details) });

export const registerPatient = (details) => post('/auth/register/patient', details);
export const registerDoctor = (details) => post('/auth/register/doctor', details);
