// src/App.js
import { useState, useEffect } from 'react';
import Header from './components/Header';
import Message from './components/Message';
import AuthForm from './components/AuthForm';
import NotesList from './components/NotesList';
import NoteEditor from './components/NoteEditor';
import SharedNote from './components/SharedNote';
import useApi from './hooks/useApi';

const App = ({ currentPath = '/', navigate = () => { } }) => {
  const [user, setUser] = useState(null);
  const [notes, setNotes] = useState([]);
  const [currentView, setCurrentView] = useState('login');
  const [editingNote, setEditingNote] = useState(null);
  const [shareId, setShareId] = useState('');
  const [sharedNote, setSharedNote] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    title: '',
    content: '',
    version: 0
  });

  const { apiCall, getToken, setToken, removeToken, API_BASE } = useApi();

  const showMessage = (message, isError = false) => {
    if (isError) {
      setError(message);
      setSuccess('');
    } else {
      setSuccess(message);
      setError('');
    }
    setTimeout(() => {
      setError('');
      setSuccess('');
    }, 3000);
  };

  const handleAuth = async (isLogin = true) => {
    setLoading(true);
    try {
      const endpoint = isLogin ? '/login' : '/register';
      let url = endpoint;
      if (isLogin && shareId) {
      url += `?shareId=${shareId}`;
    }

      const body = isLogin
        ? { username: formData.username, password: formData.password }
        : { username: formData.username, email: formData.email, password: formData.password };

      const token = await apiCall(url, 'POST', body);
      setToken(token);

      const userInfo = await apiCall('/me');
      setUser(userInfo);

          setShareId('');
      
      setCurrentView('notes');
      navigate('/');
      setFormData({ username: '', email: '', password: '', title: '', content: '', version: 0 });
      showMessage(isLogin ? 'Logged in successfully!' : 'Registered successfully!');
    } catch (err) {
      showMessage(err.message, true);
    }
    setLoading(false);
  };

  const loadNotes = async () => {
    try {
      const notesData = await apiCall('/notes');
      setNotes(notesData);
    } catch (err) {
      showMessage('Failed to load notes: ' + err.message, true);
    }
  };

  const createNote = async () => {
    if (!formData.title.trim() || !formData.content.trim()) {
      showMessage('Title and content are required', true);
      return;
    }

    setLoading(true);
    try {
      const newNote = await apiCall('/notes', 'POST', {
        title: formData.title,
        content: formData.content
      });
      setNotes([...notes, newNote]);
      setFormData({ ...formData, title: '', content: '' });
      setCurrentView('notes');
      showMessage('Note created successfully!');
    } catch (err) {
      showMessage('Failed to create note: ' + err.message, true);
    }
    setLoading(false);
  };

  const updateNote = async () => {
    if (!formData.title.trim() || !formData.content.trim()) {
      showMessage('Title and content are required', true);
      return;
    }

    setLoading(true);
    try {
      const updatedNote = await apiCall(`/notes/${editingNote.id}`, 'PUT', {
        title: formData.title,
        content: formData.content,
        version: formData.version
      });
      setNotes(notes.map(note => note.id === editingNote.id ? updatedNote : note));
      setEditingNote(null);
      setFormData({ ...formData, title: '', content: '', version: 0 });
      setCurrentView('notes');
      showMessage('Note updated successfully!');
    } catch (err) {
      showMessage('Failed to update note: ' + err.message, true);
    }
    setLoading(false);
  };

  const deleteNote = async (id) => {
    if (!window.confirm('Are you sure you want to delete this note?')) return;

    setLoading(true);
    try {
      await apiCall(`/notes/${id}`, 'DELETE');
      setNotes(notes.filter(note => note.id !== id));
      showMessage('Note deleted successfully!');
    } catch (err) {
      showMessage('Failed to delete note: ' + err.message, true);
    }
    setLoading(false);
  };

  const shareNote = async (id) => {
    setLoading(true);
    try {
      const shareUrl = await apiCall(`/notes/${id}/share`);
      navigator.clipboard.writeText(shareUrl);
      showMessage('Share URL copied to clipboard!');
    } catch (err) {
      showMessage('Failed to generate share URL: ' + err.message, true);
    }
    setLoading(false);
  };

  const loadSharedNoteById = async (shareIdParam) => {
    setLoading(true);
    try {
      const response = await fetch(`${API_BASE}/notes/shared/${shareIdParam}`);

      if (!response.ok) {
        throw new Error('Shared note not found or invalid share ID');
      }

      const note = await response.json();
      setSharedNote(note);
      setFormData({
        ...formData,
        title: note.title,
        content: note.content,
        version: note.version
      });
      setCurrentView('shared-note');
      setShareId(shareIdParam);
    } catch (err) {
      showMessage('Failed to load shared note: ' + err.message, true);
      navigate('/');
      setCurrentView('login');
    }
    setLoading(false);
  };

  const loadSharedNote = async () => {
    if (!shareId.trim()) {
      showMessage('Please enter a share ID', true);
      return;
    }
    await loadSharedNoteById(shareId);
  };

  const updateSharedNote = async () => {
    if (!formData.title.trim() || !formData.content.trim()) {
      showMessage('Title and content are required', true);
      return;
    }

    setLoading(true);
    try {
      const updatedNote = await apiCall(`/notes/shared/${shareId}`, 'PUT', {
        title: formData.title,
        content: formData.content,
        version: formData.version
      });
      setSharedNote(updatedNote);
      setFormData({
        ...formData,
        title: updatedNote.title,
        content: updatedNote.content,
        version: updatedNote.version
      });
      showMessage('Shared note updated successfully!');
    } catch (err) {
      showMessage('Failed to update shared note: ' + err.message, true);
    }
    setLoading(false);
  };

  const logout = () => {
    removeToken();
    setUser(null);
    setNotes([]);
    setCurrentView('login');
    navigate('/');
    setFormData({ username: '', email: '', password: '', title: '', content: '', version: 0 });
    showMessage('Logged out successfully!');
  };

  const startEdit = (note) => {
    setEditingNote(note);
    setFormData({
      ...formData,
      title: note.title,
      content: note.content,
      version: note.version
    });
    setCurrentView('edit-note');
  };

  const handleCancelEdit = () => {
    setCurrentView('notes');
    setEditingNote(null);
    setFormData({ ...formData, title: '', content: '', version: 0 });
  };

  const handleCloseShared = () => {
    navigate('/');
    setCurrentView('login');
    setSharedNote(null);
    setShareId('');
  };

  // Handle URL routing
  useEffect(() => {
    if (currentPath.startsWith('/shared/')) {
      const shareIdFromUrl = currentPath.split('/shared/')[1];
      if (shareIdFromUrl) {
        loadSharedNoteById(shareIdFromUrl);
        return;
      }
    }

    const token = getToken();
    if (token && currentPath === '/') {
      apiCall('/me')
        .then(userInfo => {
          setUser(userInfo);
          setCurrentView('notes');
        })
        .catch(() => {
          removeToken();
          setCurrentView('login');
        });
    } else if (currentPath === '/') {
      setCurrentView('login');
    }
  }, [currentPath]);

  // Load notes when user is authenticated and on notes view
  useEffect(() => {
    if (user && currentView === 'notes') {
      loadNotes();
    }
  }, [user, currentView]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      <Header
        user={user}
        logout={logout}
        navigate={navigate}
        setCurrentView={setCurrentView}
      />

      <Message error={error} success={success} />

      <div className="max-w-4xl mx-auto px-4 py-8">
        {currentView === 'login' && (
          <AuthForm
            formData={formData}
            setFormData={setFormData}
            handleAuth={handleAuth}
            loading={loading}
            shareId={shareId}
            setShareId={setShareId}
            loadSharedNote={loadSharedNote}
          />
        )}

        {currentView === 'notes' && (
          <NotesList
            notes={notes}
            setCurrentView={setCurrentView}
            onEdit={startEdit}
            onShare={shareNote}
            onDelete={deleteNote}
          />
        )}

        {(currentView === 'create-note' || currentView === 'edit-note') && (
          <NoteEditor
            isEdit={currentView === 'edit-note'}
            formData={formData}
            setFormData={setFormData}
            onSave={currentView === 'create-note' ? createNote : updateNote}
            onCancel={handleCancelEdit}
            loading={loading}
          />
        )}

        {currentView === 'shared-note' && sharedNote && (
          <SharedNote
            sharedNote={sharedNote}
            formData={formData}
            setFormData={setFormData}
            onSave={updateSharedNote}
            onClose={handleCloseShared}
            loading={loading}
            user={user}
            setCurrentView={setCurrentView} // Add this line
          />
        )}
      </div>
    </div>
  );
};

export default App;