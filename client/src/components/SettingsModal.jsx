import { Settings, X, Moon, Bell, Mail } from 'lucide-react';

function SettingsModal({ isOpen, onClose }) {
    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
            <div className="bg-[var(--bg-secondary)] w-full max-w-lg rounded-2xl border border-white/10 shadow-2xl overflow-hidden animate-fadeIn">
                <div className="p-6 border-b border-white/5 flex justify-between items-center">
                    <h3 className="text-xl font-bold text-white flex items-center gap-2">
                        <Settings className="text-[var(--accent-primary)]" />
                        Settings
                    </h3>
                    <button onClick={onClose} className="text-gray-400 hover:text-white transition-colors">
                        <X className="text-xl" />
                    </button>
                </div>

                <div className="p-6 space-y-6">
                    {/* Appearance */}
                    <div>
                        <h4 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-4">Appearance</h4>
                        <div className="flex items-center justify-between p-4 rounded-xl bg-[var(--bg-primary)] border border-white/5">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-lg bg-[var(--bg-secondary)] flex items-center justify-center text-white">
                                    <Moon className="text-xl" />
                                </div>
                                <div>
                                    <div className="text-white font-medium">Dark Mode</div>
                                    <div className="text-xs text-gray-500">Currently active</div>
                                </div>
                            </div>
                            <div className="w-12 h-6 bg-[var(--accent-primary)] rounded-full relative cursor-pointer">
                                <div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full shadow-sm"></div>
                            </div>
                        </div>
                    </div>

                    {/* Notifications */}
                    <div>
                        <h4 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-4">Notifications</h4>
                        <div className="space-y-3">
                            <div className="flex items-center justify-between p-4 rounded-xl bg-[var(--bg-primary)] border border-white/5">
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-lg bg-[var(--bg-secondary)] flex items-center justify-center text-white">
                                        <Bell className="text-xl" />
                                    </div>
                                    <div>
                                        <div className="text-white font-medium">Push Notifications</div>
                                        <div className="text-xs text-gray-500">Get updates on project activity</div>
                                    </div>
                                </div>
                                <div className="w-12 h-6 bg-gray-600 rounded-full relative cursor-pointer">
                                    <div className="absolute left-1 top-1 w-4 h-4 bg-white rounded-full shadow-sm"></div>
                                </div>
                            </div>
                            <div className="flex items-center justify-between p-4 rounded-xl bg-[var(--bg-primary)] border border-white/5">
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-lg bg-[var(--bg-secondary)] flex items-center justify-center text-white">
                                        <Mail className="text-xl" />
                                    </div>
                                    <div>
                                        <div className="text-white font-medium">Email Digest</div>
                                        <div className="text-xs text-gray-500">Weekly summary of your teams</div>
                                    </div>
                                </div>
                                <div className="w-12 h-6 bg-[var(--accent-primary)] rounded-full relative cursor-pointer">
                                    <div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full shadow-sm"></div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="p-6 border-t border-white/5 bg-black/10 text-right">
                    <button
                        onClick={onClose}
                        className="px-6 py-2.5 rounded-xl bg-[var(--bg-card)] text-white hover:bg-white/10 transition-colors font-medium border border-white/5"
                    >
                        Done
                    </button>
                </div>
            </div>
        </div>
    );
}

export default SettingsModal;
