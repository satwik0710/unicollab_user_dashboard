import { FolderKanban, Users, Handshake, Group } from 'lucide-react';

const iconMap = {
    'folder-kanban': FolderKanban,
    'users': Users,
    'handshake': Handshake,
    'group': Users // mapped to Users for now
};

function StatsGrid({ stats }) {
    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {stats.map((stat, index) => {
                const IconComponent = iconMap[stat.icon] || Users;
                return (
                    <div key={index} className="card-base card-hover p-5 border border-white/5">
                        <div className="flex justify-between items-start mb-4">
                            <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center text-[var(--accent-primary)]">
                                <IconComponent className="text-2xl" />
                            </div>
                            <span className="text-xs font-medium px-2 py-1 rounded bg-[var(--highlight)]/10 text-[var(--highlight)]">
                                {stat.trend}
                            </span>
                        </div>
                        <div>
                            <h3 className="text-3xl font-bold text-white mb-1">{stat.value}</h3>
                            <p className="text-sm text-gray-400">{stat.title}</p>
                        </div>
                    </div>
                );
            })}
        </div>
    );
}

export default StatsGrid;
