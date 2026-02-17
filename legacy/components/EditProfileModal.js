function EditProfileModal({ isOpen, onClose, user, onSave }) {
    if (!isOpen) return null;

    const [formData, setFormData] = React.useState({
        name: '',
        role: '',
        avatar: ''
    });
    
    const [skills, setSkills] = React.useState([]);
    const [newSkill, setNewSkill] = React.useState('');

    // Reset state when modal opens or user changes
    React.useEffect(() => {
        if (isOpen && user) {
            setFormData({
                name: user.name || '',
                role: user.role || '',
                avatar: user.avatar || ''
            });
            setSkills(user.skills || []);
            setNewSkill('');
        }
    }, [isOpen, user]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleAddSkill = (e) => {
        e.preventDefault(); // Prevent form submission
        const trimmedSkill = newSkill.trim();
        if (trimmedSkill && !skills.includes(trimmedSkill)) {
            setSkills([...skills, trimmedSkill]);
            setNewSkill('');
        }
    };

    const handleRemoveSkill = (skillToRemove) => {
        setSkills(skills.filter(skill => skill !== skillToRemove));
    };

    const handleKeyDown = (e) => {
        if (e.key === 'Enter') {
            e.preventDefault();
            handleAddSkill(e);
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const updatedUser = {
            ...user,
            name: formData.name,
            role: formData.role,
            skills: skills,
            avatar: formData.avatar
        };
        onSave(updatedUser);
        onClose();
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
            <div className="bg-[var(--bg-secondary)] w-full max-w-md rounded-2xl border border-white/10 shadow-2xl overflow-hidden animate-[fadeIn_0.2s_ease-out]">
                <div className="p-6 border-b border-white/5 flex justify-between items-center">
                    <h3 className="text-xl font-bold text-white">Edit Profile</h3>
                    <button onClick={onClose} className="text-gray-400 hover:text-white transition-colors">
                        <div className="icon-x text-xl"></div>
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="p-6 space-y-5">
                    <div>
                        <label className="block text-sm text-gray-400 mb-1">Full Name</label>
                        <input
                            type="text"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            className="w-full bg-[var(--bg-primary)] border border-white/10 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:border-[var(--accent-primary)] transition-colors"
                            required
                        />
                    </div>

                    <div>
                        <label className="block text-sm text-gray-400 mb-1">Role / Title</label>
                        <input
                            type="text"
                            name="role"
                            value={formData.role}
                            onChange={handleChange}
                            className="w-full bg-[var(--bg-primary)] border border-white/10 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:border-[var(--accent-primary)] transition-colors"
                            required
                        />
                    </div>

                    <div>
                        <label className="block text-sm text-gray-400 mb-2">Skills</label>
                        
                        {/* Skill Tags */}
                        <div className="flex flex-wrap gap-2 mb-3 min-h-[30px]">
                            {skills.map((skill, index) => (
                                <span key={index} className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-[var(--accent-primary)]/10 text-[var(--accent-primary)] text-sm border border-[var(--accent-primary)]/20 animate-[fadeIn_0.2s_ease-out]">
                                    {skill}
                                    <button 
                                        type="button"
                                        onClick={() => handleRemoveSkill(skill)}
                                        className="hover:text-white transition-colors focus:outline-none flex items-center justify-center"
                                    >
                                        <div className="icon-x w-3 h-3"></div>
                                    </button>
                                </span>
                            ))}
                        </div>

                        {/* Add Skill Input */}
                        <div className="flex gap-2">
                            <input
                                type="text"
                                value={newSkill}
                                onChange={(e) => setNewSkill(e.target.value)}
                                onKeyDown={handleKeyDown}
                                placeholder="Add skill (press Enter)"
                                className="flex-1 bg-[var(--bg-primary)] border border-white/10 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:border-[var(--accent-primary)] transition-colors"
                            />
                            <button
                                type="button"
                                onClick={handleAddSkill}
                                disabled={!newSkill.trim()}
                                className="px-4 py-2.5 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl text-white transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
                            >
                                <div className="icon-plus text-xl"></div>
                            </button>
                        </div>
                    </div>
                    
                    <div>
                        <label className="block text-sm text-gray-400 mb-1">Avatar URL</label>
                        <div className="flex gap-3">
                            <div className="w-12 h-12 rounded-full overflow-hidden border border-white/10 flex-shrink-0 bg-[var(--bg-card)]">
                                <img src={formData.avatar} alt="Preview" className="w-full h-full object-cover" />
                            </div>
                            <input
                                type="url"
                                name="avatar"
                                value={formData.avatar}
                                onChange={handleChange}
                                className="flex-1 bg-[var(--bg-primary)] border border-white/10 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:border-[var(--accent-primary)] transition-colors text-sm"
                            />
                        </div>
                    </div>

                    <div className="pt-4 flex gap-3">
                        <button
                            type="button"
                            onClick={onClose}
                            className="flex-1 px-4 py-2.5 rounded-xl border border-white/10 text-white hover:bg-white/5 transition-colors font-medium"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            className="flex-1 btn-primary justify-center"
                        >
                            Save Changes
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}