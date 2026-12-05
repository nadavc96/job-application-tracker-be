import { LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link, useLocation } from "react-router-dom";
import { useLogout } from "@/hooks/useLogout";
import { AddApplicationDialog } from "./add-application-dialog";
import type { APPLICATION } from "@/types/application";
import { SearchInput } from "./search-input";

interface NavbarProps {
  addApplication?: (app: APPLICATION) => void;
  searchTerm?: string;
  onSearchChange?: (value: string) => void;
}

export function Navbar({
  addApplication,
  searchTerm,
  onSearchChange,
}: NavbarProps) {
  const handleLogout = useLogout();
  const { pathname } = useLocation();

  const isActive = (path: string) => pathname.startsWith(path);

  return (
    <header className="border-b bg-background">
      <div className="h-14 sm:h-15 flex items-center justify-between px-4 sm:px-7 gap-3">
        <div className="flex items-center gap-4 sm:gap-8 min-w-0">
          <Link
            to={"/dashboard"}
            className="flex items-center gap-2 font-semibold text-sm shrink-0"
          >
            <div className="h-6.5 w-6.5 rounded-md bg-foreground flex items-center justify-center shrink-0">
              {/* logo mark */}
            </div>
            <span className="hidden xs:inline">Trackly</span>
          </Link>

          {/* Nav: scrolls horizontally instead of hiding on small screens */}
          <nav className="flex items-center gap-1 overflow-x-auto no-scrollbar">
            <Link
              to={"/dashboard"}
              className={`px-3 py-1.5 rounded-md text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-muted whitespace-nowrap ${isActive("/dashboard") ? "bg-muted" : ""}`}
            >
              Dashboard
            </Link>
            <Link
              to={"/analytics"}
              className={`px-3 py-1.5 rounded-md text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-muted whitespace-nowrap  ${isActive("/analytics") ? "bg-muted" : ""}`}
            >
              Analytics
            </Link>
          </nav>
        </div>

        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          {/* Search: inline from md up, moves below header on mobile */}
          {!isActive("/analytics") && onSearchChange && addApplication && (
            <>
              <SearchInput
                value={searchTerm ?? ""}
                onChange={onSearchChange}
                className="hidden md:block w-48 lg:w-64"
              />
              <AddApplicationDialog addApplication={addApplication} />
            </>
          )}
          <Button
            variant="outline"
            size="sm"
            className="gap-1.5 px-2.5 sm:px-3"
            onClick={handleLogout}
          >
            <LogOut className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Log out</span>
          </Button>
        </div>
      </div>

      {/* Search row: only rendered below md */}
      {!isActive("/analytics") && onSearchChange && (
        <div className="md:hidden px-4 pb-3">
          <div className="relative">
            <SearchInput value={searchTerm ?? ""} onChange={onSearchChange} />
          </div>
        </div>
      )}
    </header>
  );
}
