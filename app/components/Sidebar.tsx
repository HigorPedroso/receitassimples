import { signOut } from 'next-auth/react';
import { LuLogOut } from 'react-icons/lu';

export default function Sidebar() {
  // ... existing code ...

  return (
    <aside className="bg-white h-screen w-64 fixed left-0 top-0 border-r border-gray-200">
      {/* ... existing sidebar content ... */}

      {/* Add this near the bottom of the sidebar */}
      <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-gray-200">
        <button
          onClick={() => signOut({ callbackUrl: '/login' })}
          className="flex items-center w-full px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
        >
          <LuLogOut className="w-5 h-5 mr-3" />
          <span>Logout</span>
        </button>
      </div>
    </aside>
  );
}