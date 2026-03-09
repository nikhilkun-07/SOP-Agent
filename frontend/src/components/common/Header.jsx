import { LogOut } from "lucide-react";
import Button from "./Button";

const Header = ({ title, subtitle, user, onLogout, rightContent }) => {
  return (
    <div className="bg-white shadow-sm border-b sticky top-0 z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex justify-between items-center">
          <div className="flex items-center space-x-4">
            {title && (
              <div>
                <h1 className="text-xl font-semibold text-gray-900">{title}</h1>
                {subtitle && (
                  <p className="text-sm text-gray-500">{subtitle}</p>
                )}
              </div>
            )}
          </div>
          <div className="flex items-center space-x-3">
            {rightContent}
            {user && onLogout && (
              <Button
                variant="ghost"
                onClick={onLogout}
                icon={LogOut}
                className="text-gray-600 hover:text-red-600 hover:bg-red-50"
              >
                Logout
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Header;
