export const DASHBOARD_DATA = {
    stats: [
        { title: "Active Projects", value: "12", icon: "folder-kanban", trend: "+2 this week" },
        { title: "Teammates", value: "28", icon: "users", trend: "Active now" },
        { title: "Collab Requests", value: "5", icon: "handshake", trend: "3 Pending" },
        { title: "Ongoing Teams", value: "4", icon: "users", trend: "All healthy" }
    ],
    projects: [
        {
            id: 1,
            title: "EcoTrack AI",
            domain: "AI & Sustainability",
            skills: ["Python", "ML", "React"],
            progress: 75,
            teamSize: "3/5"
        },
        {
            id: 2,
            title: "Campus Connect",
            domain: "Web Development",
            skills: ["Node.js", "MongoDB", "Vue"],
            progress: 40,
            teamSize: "2/4"
        },
        {
            id: 3,
            title: "RoboMedic",
            domain: "Robotics & Health",
            skills: ["C++", "ROS", "3D Printing"],
            progress: 15,
            teamSize: "4/6"
        },
        {
            id: 4,
            title: "FinTech Dashboard",
            domain: "Finance Tech",
            skills: ["React", "D3.js", "Solidity"],
            progress: 90,
            teamSize: "2/3"
        },
        {
            id: 5,
            title: "AR Museum Guide",
            domain: "AR/VR",
            skills: ["Unity", "C#", "Blender"],
            progress: 30,
            teamSize: "1/4"
        },
        {
            id: 6,
            title: "Smart Dorms",
            domain: "IoT",
            skills: ["Arduino", "MQTT", "Flutter"],
            progress: 60,
            teamSize: "3/3"
        }
    ],
    activities: [
        { type: 'request', user: 'Sarah Chen', action: 'requested to join', project: 'EcoTrack AI', time: '2h ago' },
        { type: 'update', user: 'Mike Ross', action: 'pushed updates to', project: 'Campus Connect', time: '5h ago' },
        { type: 'join', user: 'Alex Wong', action: 'joined team', project: 'RoboMedic', time: '1d ago' },
    ],
    user: {
        name: "Jordan Lee",
        role: "Founder / Full Stack",
        avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80",
        skills: ["React", "Node.js", "UI/UX", "Python"]
    }
};
