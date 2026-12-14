import { Outlet } from "react-router-dom";
import UserProfile from "./UserProfile";

const TodoLayout = () => {
  return (
    <div className="min-h-screen bg-gray-50">

      {/* Header */}
      <header className="h-16 bg-white border-b border-gray-200 px-6 flex items-center justify-end p-absolute">
        <UserProfile />
      </header>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-6 py-8">
        <Outlet />
      </main>

    </div>
  );
};

export default TodoLayout;