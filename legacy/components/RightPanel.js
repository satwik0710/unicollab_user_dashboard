function RightPanel({ user, activities, onUpdateProfile }) {
    const [isEditModalOpen, setIsEditModalOpen] = React.useState(false);

    return (
        <div className="space-y-6">
            {/* Profile Card */}
            <div className="card-base p-6 border border-white/5 text-center relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-20 bg-gradient-to-b from-[var(--bg-secondary)] to-transparent opacity-50"></div>
                
                <div className="relative z-10">
                    <div className="w-24 h-24 mx-auto rounded-full p-1 bg-gradient-to-tr from-[var(--accent-primary)] to-[var(--accent-cta)] mb-3">
                        <div className="w-full h-full rounded-full border-4 border-[var(--bg-card)] overflow-hidden">
                            <img src={user.avatar} alt={user.name} className="w-full h-full object-cover" />
                        </div>
                    </div>
                    
                    <h3 className="text-xl font-bold text-white mb-4">{user.name}</h3>
                    
                    <div className="flex flex-wrap justify-center gap-2 mb-6">
                        {user.skills.slice(0, 3).map((skill, idx) => (
                            <span key={idx} className="px-3 py-1 rounded-lg bg-black/20 text-xs text-gray-300">
                                {skill}
                            </span>
                        ))}
                    </div>

                    <button 
                        onClick={() => setIsEditModalOpen(true)}
                        className="w-full py-2 rounded-xl bg-white/5 hover:bg-white/10 text-white text-sm font-medium transition-colors border border-white/10"
                    >
                        Edit Profile
                    </button>
                </div>
            </div>

            {/* Team Activity */}
            <div className="card-base p-6 border border-white/5">
                <div className="flex items-center justify-between mb-4">
                    <h3 className="font-bold text-white text-lg">Team Activity</h3>
                    <button className="p-1 hover:bg-white/5 rounded">
                        <div className="icon-ellipsis text-gray-400"></div>
                    </button>
                </div>

                <div className="space-y-5">
                    {activities.map((activity, index) => (
                        <div key={index} className="flex gap-3 items-start relative">
                            {index !== activities.length - 1 && (
                                <div className="absolute left-[15px] top-8 bottom-[-12px] w-[1px] bg-white/10"></div>
                            )}
                            
                            <div className={`w-8 h-8 rounded-full flex-shrink-0 flex items-center justify-center text-xs font-bold border-2 border-[var(--bg-card)] ${
                                activity.type === 'request' ? 'bg-[var(--accent-cta)] text-white' :
                                activity.type === 'update' ? 'bg-[var(--accent-primary)] text-[var(--bg-primary)]' :
                                'bg-[var(--accent-soft)] text-[var(--bg-primary)]'
                            }`}>
                                {activity.user.charAt(0)}
                            </div>
                            
                            <div className="flex-1">
                                <p className="text-sm text-gray-300 leading-snug">
                                    <span className="font-semibold text-white">{activity.user}</span> 
                                    {' '}{activity.action}{' '}
                                    <span className="text-[var(--accent-primary)]">{activity.project}</span>
                                </p>
                                <span className="text-xs text-gray-500 mt-1 block">{activity.time}</span>
                            </div>
                        </div>
                    ))}
                </div>
                
                <button className="w-full mt-5 text-xs text-gray-400 hover:text-white transition-colors">
                    View All Activity
                </button>
            </div>

            {/* Quick Invite Box */}
            <div className="rounded-[20px] p-5 bg-gradient-to-br from-[var(--accent-cta)] to-purple-600 text-white relative overflow-hidden">
                <div className="absolute top-0 right-0 w-20 h-20 bg-white opacity-10 rounded-full blur-xl transform translate-x-4 -translate-y-4"></div>
                <h3 className="font-bold text-lg mb-2 relative z-10">Invite Teammates</h3>
                <p className="text-white/80 text-sm mb-4 relative z-10">Collaborate faster by inviting friends to your project.</p>
                <div className="flex gap-2 relative z-10">
                    <input type="text" placeholder="Email address" className="bg-white/20 border-none placeholder-white/50 text-white text-xs rounded-lg px-3 py-2 flex-1 focus:outline-none focus:ring-1 focus:ring-white/50" />
                    <button className="bg-white text-[var(--accent-cta)] rounded-lg px-3 py-2 text-xs font-bold hover:bg-opacity-90">
                        Invite
                    </button>
                </div>
            </div>

            {/* Edit Profile Modal */}
            <EditProfileModal 
                isOpen={isEditModalOpen} 
                onClose={() => setIsEditModalOpen(false)} 
                user={user} 
                onSave={onUpdateProfile} 
            />
        </div>
    );
}