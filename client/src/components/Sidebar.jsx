import { LayoutDashboard, Store, FolderKanban, Users, Bot, Menu, X, Settings, LogOut } from 'lucide-react';

function Sidebar({ isOpen, toggleSidebar, onSettingsClick, closeSidebar }) {
    const menuItems = [
        { name: 'My Dashboard', icon: LayoutDashboard, active: true },
        { name: 'Marketplace', icon: Store, active: false },
        { name: 'My Projects', icon: FolderKanban, active: false },
        { name: 'My Teams', icon: Users, active: false },
        { name: 'AI Guide', icon: Bot, active: false },
    ];

    // Mobile: w-64, slide in/out. Desktop: w-64/w-20 transition.
    const sidebarClasses = `
        fixed top-0 left-0 h-full z-50 bg-[var(--bg-secondary)] border-r border-white/5 flex flex-col
        transition-all duration-300 ease-in-out
        w-64 
        ${isOpen ? 'translate-x-0' : '-translate-x-full'} 
        lg:translate-x-0 
        ${isOpen ? 'lg:w-64' : 'lg:w-20'}
    `;

    return (
        <>
            <aside className={sidebarClasses}>
                {/* Logo Area / Toggle */}
                <div className="h-16 lg:h-20 flex items-center px-4 border-b border-white/5 justify-between lg:justify-start">
                    {/* Desktop Toggle */}
                    <button
                        onClick={toggleSidebar}
                        className="hidden lg:flex w-10 h-10 rounded-xl hover:bg-white/5 items-center justify-center text-white transition-colors"
                    >
                        <Menu className="text-xl" />
                    </button>

                    {/* Mobile Close Button */}
                    <button
                        onClick={closeSidebar}
                        className="lg:hidden w-10 h-10 rounded-xl hover:bg-white/5 flex items-center justify-center text-white transition-colors"
                    >
                        <X className="text-xl" />
                    </button>

                    <div className={`flex items-center gap-2 ml-3 transition-opacity duration-200 ${isOpen ? 'opacity-100' : 'lg:opacity-0 lg:w-0 lg:overflow-hidden'}`}>
                        <div className="w-8 h-8 rounded-lg bg-[var(--accent-primary)] flex items-center justify-center text-[var(--bg-primary)] font-bold text-lg flex-shrink-0">
                            U
                        </div>
                        <span className="text-xl font-bold tracking-tight text-white whitespace-nowrap">UniCollab</span>
                    </div>
                </div>

                {/* Navigation */}
                <nav className={`flex-1 py-6 px-3 space-y-1 overflow-y-auto transition-opacity duration-200 ${isOpen ? 'opacity-100' : 'lg:opacity-0 lg:pointer-events-none'}`}>
                    {menuItems.map((item) => (
                        <div key={item.name} className={`nav-item group ${item.active ? 'active' : ''}`} title={item.name}>
                            <item.icon className={`sidebar-icon ${item.active ? 'text-[var(--accent-primary)]' : 'group-hover:text-[var(--accent-primary)]'}`} />
                            <span className="whitespace-nowrap text-sm lg:text-base">{item.name}</span>
                        </div>
                    ))}
                </nav>

                {/* Bottom Section */}
                <div className={`p-4 border-t border-white/5 space-y-2 transition-opacity duration-200 ${isOpen ? 'opacity-100' : 'lg:opacity-0 lg:pointer-events-none'}`}>
                    <div
                        onClick={onSettingsClick}
                        className="nav-item group"
                    >
                        <Settings className="sidebar-icon" />
                        <span className="text-sm lg:text-base">Settings</span>
                    </div>
                    <div className="nav-item group mt-2 text-[var(--accent-cta)] hover:bg-[var(--accent-cta)] hover:text-white">
                        <LogOut className="sidebar-icon" />
                        <span className="text-sm lg:text-base">Logout</span>
                    </div>
                </div>
            </aside>

            {/* Mobile Overlay */}
            {isOpen && (
                <div
                    className="fixed inset-0 bg-black/60 z-40 lg:hidden backdrop-blur-sm transition-opacity"
                    onClick={closeSidebar}
                ></div>
            )}
        </>
    );
}

export default Sidebar;
