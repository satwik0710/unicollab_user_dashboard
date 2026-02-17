import { useState, useEffect } from 'react';
import Sidebar from './Sidebar';
import Navbar from './Navbar';
import HeroSection from './HeroSection';
import StatsGrid from './StatsGrid';
import ProjectGrid from './ProjectGrid';
import RightPanel from './RightPanel';
import SettingsModal from './SettingsModal';
import { DASHBOARD_DATA } from '../utils/data';

function DashboardLayout() {
    const [sidebarOpen, setSidebarOpen] = useState(true);
    const [settingsOpen, setSettingsOpen] = useState(false);
    // Initialize user state from the static data
    const [user, setUser] = useState(DASHBOARD_DATA.user);

    // Initial check for screen size to collapse sidebar on mobile by default
    useEffect(() => {
        const handleResize = () => {
            if (window.innerWidth < 1024) {
                setSidebarOpen(false);
            } else {
                setSidebarOpen(true);
            }
        };

        // Set initial state
        if (window.innerWidth < 1024) {
            setSidebarOpen(false);
        }

        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    const toggleSidebar = () => setSidebarOpen(!sidebarOpen);
    const closeSidebar = () => setSidebarOpen(false); // Explicit close for mobile overlay

    const handleUpdateProfile = (updatedUser) => {
        setUser(updatedUser);
    };

    return (
        <div className="min-h-screen bg-[var(--bg-primary)] flex">
            {/* Sidebar */}
            <Sidebar
                isOpen={sidebarOpen}
                toggleSidebar={toggleSidebar}
                closeSidebar={closeSidebar}
                onSettingsClick={() => setSettingsOpen(true)}
            />

            {/* Main Content Wrapper */}
            <div className={`flex-1 flex flex-col min-h-screen transition-all duration-300 ml-0 ${sidebarOpen ? 'lg:ml-64' : 'lg:ml-20'}`}>
                <Navbar toggleSidebar={toggleSidebar} user={user} />

                <main className="flex-1 p-4 lg:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
                    {/* Left/Center Column (Content) */}
                    <div className="lg:col-span-8 space-y-6 lg:space-y-8">
                        <HeroSection />
                        <StatsGrid stats={DASHBOARD_DATA.stats} />
                        <ProjectGrid projects={DASHBOARD_DATA.projects} />
                    </div>

                    {/* Right Column (Profile/Activity) */}
                    <div className="lg:col-span-4">
                        <RightPanel
                            user={user}
                            activities={DASHBOARD_DATA.activities}
                            onUpdateProfile={handleUpdateProfile}
                        />
                    </div>
                </main>
            </div>

            {/* Modals */}
            <SettingsModal
                isOpen={settingsOpen}
                onClose={() => setSettingsOpen(false)}
            />
        </div>
    );
}

export default DashboardLayout;
