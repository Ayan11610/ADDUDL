// Profile tab of Settings (F4): the profile (PAT-51, DOC-32) or, after Edit, the form (PAT-52, DOC-33).
import { useState } from 'react';
import useAuth from '../../auth/useAuth.js';
import ProfileEditForm from './ProfileEditForm.jsx';
import ProfileView from './ProfileView.jsx';

export default function ProfileTab() {
  const { user } = useAuth();
  const [editing, setEditing] = useState(false);

  return editing
    ? <ProfileEditForm user={user} onDone={() => setEditing(false)} />
    : <ProfileView user={user} onEdit={() => setEditing(true)} />;
}
