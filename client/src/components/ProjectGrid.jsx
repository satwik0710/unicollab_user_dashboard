import { FolderKanban, MoreHorizontal, Users, ArrowRight } from 'lucide-react';

function ProjectGrid({ projects }) {
    return (
        <section>
            <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-white flex items-center gap-2">
                    <FolderKanban className="text-[var(--accent-primary)]" />
                    Active Projects
                </h2>
                <button className="text-sm text-[var(--accent-primary)] hover:text-[var(--highlight)] transition-colors">
                    View All
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {projects.map((project) => (
                    <div key={project.id} className="card-base card-hover p-5 border border-white/5 flex flex-col h-full group">
                        <div className="flex justify-between items-start mb-3">
                            <span className="px-3 py-1 rounded-full text-xs font-medium bg-[var(--accent-primary)]/10 text-[var(--accent-primary)]">
                                {project.domain}
                            </span>
                            <MoreHorizontal className="text-gray-500 hover:text-white cursor-pointer" />
                        </div>

                        <h3 className="text-lg font-bold text-white mb-2 group-hover:text-[var(--accent-primary)] transition-colors">
                            {project.title}
                        </h3>

                        <div className="flex flex-wrap gap-2 mb-4">
                            {project.skills.map((skill, idx) => (
                                <span key={idx} className="text-xs text-gray-400 border border-white/10 px-2 py-1 rounded-md">
                                    {skill}
                                </span>
                            ))}
                        </div>

                        <div className="mt-auto pt-4 border-t border-white/5">
                            <div className="flex justify-between text-xs text-gray-400 mb-1">
                                <span>Progress</span>
                                <span>{project.progress}%</span>
                            </div>
                            <div className="w-full bg-black/30 h-1.5 rounded-full mb-3 overflow-hidden">
                                <div
                                    className="bg-[var(--accent-cta)] h-full rounded-full transition-all duration-1000"
                                    style={{ width: `${project.progress}%` }}
                                ></div>
                            </div>

                            <div className="flex items-center justify-between">
                                <div className="flex items-center text-xs text-gray-400 gap-1">
                                    <Users className="text-[var(--accent-primary)] w-3 h-3" />
                                    {project.teamSize} Members
                                </div>
                                <button className="text-xs font-medium text-white hover:text-[var(--accent-cta)] transition-colors flex items-center gap-1">
                                    View Project <ArrowRight className="w-3 h-3" />
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}

export default ProjectGrid;
