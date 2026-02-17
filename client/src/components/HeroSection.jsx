import { Plus, Rocket } from 'lucide-react';

function HeroSection() {
    return (
        <div className="relative rounded-[20px] overflow-hidden p-6 lg:p-8 mb-6 lg:mb-8 group">
            {/* Dynamic Background Gradient */}
            <div className="absolute inset-0 bg-gradient-to-r from-[var(--bg-card)] to-[var(--bg-secondary)] z-0"></div>

            {/* Decorative Glows */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-[var(--accent-primary)] rounded-full blur-[100px] opacity-10"></div>
            <div className="absolute bottom-0 left-20 w-48 h-48 bg-[var(--accent-cta)] rounded-full blur-[80px] opacity-10"></div>

            <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
                <div className="max-w-2xl">
                    <h1 className="text-2xl lg:text-4xl font-bold text-white mb-3 tracking-tight leading-tight">
                        Build, Collaborate & Innovate with <span className="text-[var(--accent-primary)]">UniCollab</span>
                    </h1>
                    <p className="text-[var(--highlight)] text-opacity-80 text-sm lg:text-lg leading-relaxed mb-6">
                        Connect with students across domains, find your dream team, and build real-world projects that matter.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
                        <button className="btn-primary w-full sm:w-auto justify-center">
                            <Plus className="text-lg" />
                            Add New Project
                        </button>
                        <button className="px-6 py-2.5 rounded-xl border border-white/10 text-white hover:bg-white/5 transition-colors font-medium w-full sm:w-auto text-center">
                            Explore Ideas
                        </button>
                    </div>
                </div>

                {/* Illustration/Graphic placeholder */}
                <div className="hidden lg:flex items-center justify-center p-4">
                    <div className="w-40 h-40 relative">
                        <div className="absolute inset-0 border-4 border-[var(--accent-primary)] rounded-full opacity-20 animate-[spin_10s_linear_infinite]"></div>
                        <div className="absolute inset-4 border-4 border-[var(--accent-cta)] rounded-full opacity-20 animate-[spin_15s_linear_infinite_reverse]"></div>
                        <div className="absolute inset-0 flex items-center justify-center">
                            <Rocket className="text-5xl text-[var(--accent-soft)]" />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default HeroSection;
