import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import logo from "../../assets/coinbaseLogoNavigation-4.svg";
import { topNavLinks } from "../../data/homeData";

const languageOptions = [
  { language: "English", region: "United States" },
  { language: "English", region: "United Kingdom" },
  { language: "French", region: "France" },
  { language: "Spanish", region: "Spain" },
  { language: "German", region: "Germany" },
  { language: "Italian", region: "Italy" },
  { language: "Portuguese", region: "Brazil" },
  { language: "Dutch", region: "Netherlands" },
  { language: "Japanese", region: "Japan" },
  { language: "Korean", region: "South Korea" },
  { language: "Chinese", region: "Singapore" },
  { language: "Arabic", region: "United Arab Emirates" },
];

function Navbar({ isDark = false }) {
  const { user, isAuthenticated, logout } = useAuth();
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);
  
  const headerClass = isDark
    ? "sticky top-0 z-50 border-b border-[#1f2937] bg-[#0A0A0A] w-full"
    : "sticky top-0 z-50 border-b border-[#e9edf3] bg-white/95 backdrop-blur w-full";
  const navTextClass = isDark
    ? "text-[14px] font-semibold text-white transition-colors hover:text-[#8fb0ff]"
    : "text-[14px] font-semibold text-black transition-colors hover:text-blue-600";
  const iconButtonClass = isDark
    ? "grid h-9 w-9 place-items-center rounded-full border border-[#334155] bg-[#111827] text-white transition-colors hover:bg-[#1f2937]"
    : "grid h-9 w-9 place-items-center rounded-full border border-[#e2e8f0] bg-gray-100 text-[#596273] transition-colors hover:bg-gray-200";
  const signInClass = isDark
    ? "rounded-full border border-[#334155] bg-[#111827] px-4 py-2 text-[14px] font-semibold text-white transition-colors hover:bg-[#1f2937]"
    : "rounded-full bg-transparent border border-[#e2e8f0] px-4 py-2 text-[14px] font-semibold text-[#111827] transition-colors hover:bg-gray-100";
  const signUpClass = isDark
    ? "rounded-full bg-[#3b82f6] px-5 py-2 text-[14px] font-semibold text-white transition-colors hover:bg-[#2563eb]"
    : "rounded-full bg-[#1652f0] px-5 py-2 text-[14px] font-semibold text-white transition-colors hover:bg-[#0c46df]";
  const searchInputClass = isDark
    ? "h-9 w-full rounded-full border border-[#3b82f6] bg-[#0b1220] px-4 text-[14px] text-white shadow-[0_4px_14px_rgba(59,130,246,0.25)] outline-none"
    : "h-9 w-full rounded-full border border-[#1652f0] bg-white px-4 text-[14px] text-[#111827] shadow-[0_4px_14px_rgba(22,82,240,0.25)] outline-none";

  const handleLogout = () => {
    logout();
    setUserDropdownOpen(false);
  };

  // Get user initials for avatar
  const getUserInitials = () => {
    if (!user) return "U";
    const firstName = user.firstName || user.name?.trim().split(/\s+/)[0] || "";
    const lastName = user.lastName || user.name?.trim().split(/\s+/)[1] || "";
    if (firstName && lastName) {
      return `${firstName[0]}${lastName[0]}`.toUpperCase();
    }
    return firstName ? firstName[0].toUpperCase() : "U";
  };

  return (
    <header className={headerClass}>
      <div className="mx-auto flex h-[68px] w-full max-w-[1440px] items-center justify-between px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-6">
          <Link to="/" aria-label="Coinbase home" className="shrink-0">
            <img src={logo} alt="Coinbase" className="h-8 w-auto" />
          </Link>

          <nav className="hidden items-center gap-7 xl:flex">
            {topNavLinks.map((link) => (
              <div key={link.label} className="relative group">
                {link.dropdown ? (
                  <button
                    type="button"
                    onMouseEnter={() => setOpenDropdown(link.label)}
                    onMouseLeave={() => setOpenDropdown(null)}
                    className={`flex items-center gap-1 ${navTextClass}`}
                  >
                    {link.label}
                    <svg 
                      viewBox="0 0 24 24" 
                      className={`h-4 w-4 transition-transform duration-200 ${openDropdown === link.label ? 'rotate-180' : ''}`}
                      fill="none" 
                      stroke="currentColor" 
                      strokeWidth="2"
                    >
                      <path d="m6 9 6 6 6-6" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </button>
                ) : link.external ? (
                  <a
                    href={link.to}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={navTextClass}
                  >
                    {link.label}
                  </a>
                ) : (
                  <NavLink
                    to={link.to}
                    className={navTextClass}
                  >
                    {link.label}
                  </NavLink>
                )}
                
                {link.dropdown && (
                  <div 
                    className={`absolute left-0 top-full z-50 w-[300px] rounded-xl border border-[#e6ebf3] bg-white p-3 shadow-[0_18px_36px_rgba(15,23,42,0.16)] transition-all duration-200 ${
                      openDropdown === link.label 
                        ? 'opacity-100 translate-y-0 visible' 
                        : 'opacity-0 translate-y-1 invisible'
                    }`}
                    onMouseEnter={() => setOpenDropdown(link.label)}
                    onMouseLeave={() => setOpenDropdown(null)}
                  >
                    <div className="space-y-4">
                      {link.dropdown.map((item) => (
                        <NavLink
                          key={item.label}
                          to={item.to}
                          className="block rounded-lg p-3 transition-colors hover:bg-[#f4f7fc]"
                        >
                          <span className="block text-[15px] font-semibold text-[#111827]">
                            {item.label}
                          </span>
                          <span className="block text-[13px] text-[#6b7280]">
                            {item.description}
                          </span>
                        </NavLink>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </nav>
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          <button
            type="button"
            aria-label="Search"
            aria-expanded={isSearchOpen}
            onClick={() => setIsSearchOpen((prev) => !prev)}
            className={iconButtonClass}
          >
            <svg viewBox="0 0 24 24" className="h-[18px] w-[18px]" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="11" cy="11" r="7" />
              <path d="m20 20-3.5-3.5" strokeLinecap="round" />
            </svg>
          </button>

          <div
            className={`hidden overflow-hidden transition-all duration-300 lg:block ${isSearchOpen ? "w-[280px] xl:w-[360px] opacity-100" : "w-0 opacity-0"}`}
          >
            <input
              type="search"
              placeholder="Search"
              className={searchInputClass}
            />
          </div>

          <div className="group relative hidden sm:block">
            <button
              type="button"
              aria-label="Language"
              className={iconButtonClass}
            >
              <svg viewBox="0 0 24 24" className="h-[18px] w-[18px]" fill="none" aria-hidden="true">
                <circle cx="12" cy="12" r="9" fill="white" stroke="#111111" strokeWidth="1.5" />
                <path d="M7.1 8.3c.8-.8 1.8-.7 2.6-.2.5.3 1 .4 1.4.1.6-.4 1.3-.2 1.6.5.3.6 0 1.2-.4 1.7-.4.5-.4 1.1 0 1.5.4.4.9.7.9 1.4 0 .9-.7 1.5-1.5 1.5-.7 0-1.1.5-1.6.9-.7.6-1.5.9-2.4.5-.8-.3-1.2-1.1-1.1-2 .1-.9-.2-1.6-.8-2.3-.8-.9-.9-2.6.3-3.6Z" fill="#111111" />
                <path d="M15.7 8.1c.4-.3.9-.2 1.2.2.4.4.9.5 1.4.6.4.1.7.4.7.8 0 .5-.3.8-.8.9-.4.1-.8.4-1 .8-.2.4-.5.7-.9.6-.4 0-.7-.3-.8-.7-.2-.7-.6-1.3-.5-2 0-.5.3-.9.7-1.2Z" fill="#111111" />
              </svg>
            </button>

            <div className="pointer-events-none absolute right-0 top-12 z-40 w-[300px] translate-y-1 rounded-xl border border-[#e6ebf3] bg-white p-4 opacity-0 shadow-[0_18px_36px_rgba(15,23,42,0.16)] transition-all duration-200 group-hover:pointer-events-auto group-hover:translate-y-0 group-hover:opacity-100">
              <h3 className="text-[15px] font-semibold text-[#111827]">Language and region</h3>

              <div className="relative mt-3">
                <svg
                  viewBox="0 0 24 24"
                  className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8b95a7]"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  aria-hidden="true"
                >
                  <circle cx="11" cy="11" r="7" />
                  <path d="m20 20-3.5-3.5" strokeLinecap="round" />
                </svg>
                <input
                  type="search"
                  placeholder="Search language"
                  className="h-10 w-full rounded-lg border border-[#d7deea] bg-white pl-10 pr-3 text-[14px] text-[#111827] outline-none focus:border-[#1652f0]"
                />
              </div>

              <ul className="mt-3 max-h-64 space-y-1 overflow-y-auto pr-1">
                {languageOptions.map((item) => (
                  <li key={`${item.language}-${item.region}`}>
                    <button
                      type="button"
                      className="w-full rounded-md px-2 py-2 text-left transition-colors hover:bg-[#f4f7fc]"
                    >
                      <span className="block text-[14px] font-medium text-[#111827]">{item.language}</span>
                      <span className="block text-[12px] text-[#6b7280]">{item.region}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {isAuthenticated ? (
            // User profile dropdown when logged in
            <div className="relative">
              <button
                type="button"
                onClick={() => setUserDropdownOpen(!userDropdownOpen)}
                className="flex items-center gap-2 rounded-full border border-[#334155] bg-[#111827] px-3 py-2 text-[14px] font-semibold text-white transition-colors hover:bg-[#1f2937]"
              >
                <div className="flex h-7 w-7 items-center justify-center rounded-full bg-blue-500 text-white text-xs font-bold">
                  {getUserInitials()}
                </div>
                <span className="hidden sm:inline">{user?.firstName || user?.name?.split(" ")[0] || "User"}</span>
                <svg 
                  viewBox="0 0 24 24" 
                  className={`h-4 w-4 transition-transform duration-200 ${userDropdownOpen ? 'rotate-180' : ''}`}
                  fill="none" 
                  stroke="currentColor" 
                  strokeWidth="2"
                >
                  <path d="m6 9 6 6 6-6" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>

              {userDropdownOpen && (
                <div className="absolute right-0 top-12 z-50 w-[280px] rounded-xl border border-[#e6ebf3] bg-white py-2 shadow-[0_18px_36px_rgba(15,23,42,0.16)]">
                  <div className="border-b border-gray-200 px-4 py-3">
                    <p className="text-[14px] font-semibold text-[#111827]">
                      {user?.firstName} {user?.lastName}
                    </p>
                    <p className="text-[12px] text-[#6b7280]">{user?.email}</p>
                  </div>
                  
                  <div className="py-2">
                    <Link
                      to="/dashboard"
                      className="flex w-full items-center gap-3 px-4 py-2 text-left text-[14px] text-[#111827] transition-colors hover:bg-[#f4f7fc]"
                      onClick={() => setUserDropdownOpen(false)}
                    >
                      <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
                      </svg>
                      Dashboard
                    </Link>
                    
                    <Link
                      to="/settings"
                      className="flex w-full items-center gap-3 px-4 py-2 text-left text-[14px] text-[#111827] transition-colors hover:bg-[#f4f7fc]"
                      onClick={() => setUserDropdownOpen(false)}
                    >
                      <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                        <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                      Settings
                    </Link>
                  </div>
                  
                  <div className="border-t border-gray-200 py-2">
                    <button
                      type="button"
                      onClick={handleLogout}
                      className="flex w-full items-center gap-3 px-4 py-2 text-left text-[14px] text-red-600 transition-colors hover:bg-red-50"
                    >
                      <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                      </svg>
                      Sign out
                    </button>
                  </div>
                </div>
              )}
            </div>
          ) : (
            // Sign in and Sign up buttons when not logged in
            <>
              <Link
                to="/signin"
                className={signInClass}
              >
                Sign in
              </Link>

              <Link
                to="/signup"
                className={signUpClass}
              >
                Sign up
              </Link>
            </>
          )}

          <button
            type="button"
            aria-label="Open menu"
            className={`grid h-9 w-9 place-items-center rounded-full transition-colors xl:hidden ${
              isDark ? "text-white hover:bg-[#1f2937]" : "text-[#596273] hover:bg-[#f4f7fc]"
            }`}
          >
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <path d="M4 7h16" />
              <path d="M4 12h16" />
              <path d="M4 17h16" />
            </svg>
          </button>
        </div>
      </div>

      <div
        className={`overflow-hidden border-t transition-all duration-300 xl:hidden ${
          isDark ? "border-[#1f2937]" : "border-[#e9edf3]"
        } ${
          isSearchOpen ? "max-h-24 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="mx-auto w-full max-w-[1220px] px-4 py-4 sm:px-6">
          <div className={`origin-left transition-transform duration-300 ${isSearchOpen ? "scale-x-100" : "scale-x-0"}`}>
            <input
              type="search"
              placeholder="Search"
              className={`h-10 w-[48%] rounded-full border px-4 text-[14px] shadow-[0_4px_14px_rgba(22,82,240,0.25)] outline-none ${
                isDark
                  ? "border-[#3b82f6] bg-[#0b1220] text-white"
                  : "border-[#1652f0] bg-white text-[#111827]"
              }`}
            />
          </div>
        </div>
      </div>
    </header>
  );
}

export default Navbar;
