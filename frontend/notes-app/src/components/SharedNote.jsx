import { Save, X } from 'lucide-react';

// Shared Note Component
const SharedNote = ({ 
  formData, 
  setFormData, 
  onSave, 
  onClose, 
  loading, 
  user,
  setCurrentView 
}) => {
  const handleSignInClick = () => {
    setCurrentView('login');
  };

  const isReadOnly = !user;

  return (
    <div className="max-w-2xl mx-auto">
      <div className="bg-white rounded-xl shadow-lg p-8">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-gray-900">Shared Note</h2>
          <div className="flex gap-2">
            <span className="px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-sm font-medium">
              Shared
            </span>
            <button
              onClick={onClose}
              className="p-2 text-gray-400 hover:text-gray-600 rounded-lg"
            >
              <X size={20} />
            </button>
          </div>
        </div>

        {!user && (
          <div className="mb-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-blue-800 font-medium">Sign in to edit this note</p>
                <p className="text-blue-600 text-sm">You're currently viewing in read-only mode</p>
              </div>
              <button
                onClick={handleSignInClick}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium text-sm"
              >
                Sign In
              </button>
            </div>
          </div>
        )}

        <div className="space-y-6">
          <input
            type="text"
            value={formData.title}
            onChange={(e) => !isReadOnly && setFormData({ ...formData, title: e.target.value })}
            readOnly={isReadOnly}
            className={`w-full px-4 py-3 border rounded-lg text-lg font-medium ${
              isReadOnly 
                ? 'border-gray-200 bg-gray-50 text-gray-700 cursor-not-allowed' 
                : 'border-gray-300 focus:ring-2 focus:ring-purple-500 focus:border-transparent'
            }`}
          />
          
          <textarea
            value={formData.content}
            onChange={(e) => !isReadOnly && setFormData({ ...formData, content: e.target.value })}
            readOnly={isReadOnly}
            rows={12}
            className={`w-full px-4 py-3 border rounded-lg resize-none ${
              isReadOnly 
                ? 'border-gray-200 bg-gray-50 text-gray-700 cursor-not-allowed' 
                : 'border-gray-300 focus:ring-2 focus:ring-purple-500 focus:border-transparent'
            }`}
          />

          <div className="flex justify-between items-center">
            <span className="text-sm text-gray-500">Version: {formData.version}</span>
            {user && (
              <button
                onClick={onSave}
                disabled={loading}
                className="flex items-center gap-2 px-6 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors font-medium disabled:opacity-50"
              >
                <Save size={16} />
                {loading ? 'Saving...' : 'Save Changes'}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SharedNote;