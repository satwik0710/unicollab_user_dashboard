import { Menu, Search, Bell } from 'lucide-react';

function Navbar({ toggleSidebar, user }) {
    return (
        <header className="h-16 lg:h-20 bg-[var(--bg-primary)] border-b border-white/10 flex items-center justify-between px-4 lg:px-6 sticky top-0 z-30">
            {/* Left: Search & Toggle */}
            <div className="flex items-center gap-4 flex-1">
                {/* Mobile Hamburger */}
                <button
                    onClick={toggleSidebar}
                    className="lg:hidden w-10 h-10 -ml-2 rounded-xl hover:bg-white/5 flex items-center justify-center text-white transition-colors"
                >
                    <Menu className="text-xl" />
                </button>

                <div className="relative max-w-md w-full hidden md:block">
                    <div className="absolute left-3 top-1/2 -translate-y-1/2 text-white/40">
                        <Search className="w-5 h-5" />
                    </div>
                    <input
                        type="text"
                        placeholder="Search projects..."
                        className="w-full bg-[var(--bg-secondary)] border border-white/5 rounded-xl py-2.5 pl-10 pr-4 text-sm text-white focus:outline-none focus:border-[var(--accent-primary)] focus:ring-1 focus:ring-[var(--accent-primary)] transition-all"
                    />
                </div>
            </div>

            {/* Right: Profile & Actions */}
            <div className="flex items-center gap-3 lg:gap-5">
                <button className="relative p-2 rounded-lg hover:bg-[var(--bg-secondary)] text-white/70 hover:text-white transition-colors">
                    <Bell className="text-xl" />
                    <span className="absolute top-2 right-2 w-2 h-2 bg-[var(--accent-cta)] rounded-full"></span>
                </button>

                <div className="flex items-center gap-3 pl-3 border-l border-white/10">
                    <div className="text-right hidden sm:block">
                        <div className="text-sm font-medium text-white">{user.name}</div>
                        <div className="text-xs text-[var(--accent-primary)]">{user.role}</div>
                    </div>
                    <div className="w-8 h-8 lg:w-10 lg:h-10 rounded-full border-2 border-[var(--bg-card)] overflow-hidden">
                        <img src={user.avatar} alt={user.name} className="w-full h-full object-cover" />
                    </div>
                </div>
            </div>
        </header>
    );
}

export default Navbar;
