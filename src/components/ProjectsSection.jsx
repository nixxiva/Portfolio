import { ExternalLink, Github, ArrowRight } from "lucide-react";

const projects = [
    {
        id: 1,
        title: "Mealiably — AI Meal Planner",
        category: "AI-Powered Application",
        description:
            "An AI-powered meal planning application that delivers personalized meal recommendations through a React frontend and Ruby on Rails REST API, with PostgreSQL for persistent data storage.",
        image: "/projects/mealiably.jpg",
        tags: [
            "React",
            "Ruby on Rails",
            "PostgreSQL",
            "REST API",
            "AI Integration",
            "Cloudflare"
        ],
        demoUrl: "https://mealiably.pages.dev/",
        githubUrl: "https://github.com/nixxiva/AI_Meal_Planning_App"
    },
    {
        id: 2,
        title: "Kanto Finds",
        category: "Full-Stack Marketplace",
        description:
            "A mobile-first marketplace featuring searchable listings, category filtering, multi-photo uploads, detailed product listings, and buyer-seller communication with integrated email notifications.",
        image: "/projects/kanto-finds.png",
        tags: [
            "Next.js",
            "React",
            "TypeScript",
            "Supabase",
            "Tailwind CSS",
            "Brevo"
        ],
        demoUrl: "https://kanto-finds.vercel.app/",
        githubUrl: "https://github.com/nixxiva/kanto-finds"
    },
    {
        id: 3,
        title: "Real Estate Web System",
        category: "Full-Stack Web Application",
        description:
            "A full-stack real estate platform featuring property listings, customer inquiries, and RESTful APIs powered by Java Spring Boot and PostgreSQL, with cloud deployment through Render and Neon.",
        image: "/projects/real-estate.jpg",
        tags: [
            "Java",
            "Spring Boot",
            "PostgreSQL",
            "JavaScript",
            "CSS",
            "REST API",
            "Render",
            "Neon"
        ],
        demoUrl: "https://nixxiva.github.io/real-estate-web-app/",
        githubUrl: "https://github.com/nixxiva/real-estate-web-app"
    },
    {
        id: 4,
        title: "Paw-Tac-Toe",
        category: "Interactive Web Game",
        description:
            "A playful Cat vs. Dog Tic-Tac-Toe game featuring three switchable themes, animated game results, and score tracking. Supports keyboard and mobile touch interactions, with automated unit and end-to-end testing.",
        image: "/projects/paw-tac-toe.png",
        tags: [
            "Next.js",
            "React",
            "TypeScript",
            "CSS",
            "Playwright"
        ],
        demoUrl: "https://paw-tac-toe.vercel.app/",
        githubUrl: "https://github.com/nixxiva/Paw-Tac-Toe"
    }
];

export const ProjectsSection = () => {
    return (
        <section id="projects" className="py-20 px-4 relative">
            <div className="container mx-auto max-w-4xl">

                {/* Section Heading */}
                <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center">
                    Featured <span className="text-primary">Projects</span>
                </h2>

                <p className="text-center text-muted-foreground text-sm mb-10 max-w-xl mx-auto leading-relaxed">
                    A collection of projects showcasing my experience in
                    full-stack development, AI integration, RESTful APIs,
                    automated testing, and cloud deployment.
                </p>

                {/* Project Grid */}
				<div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch auto-rows-fr">

                    {projects.map((project) => (
                        <article
                            key={project.id}
                            className="group bg-card rounded-lg overflow-hidden shadow-xs card-hover flex flex-col h-full"
                        >

                            {/* Project Image */}
								<div className="relative w-full aspect-video shrink-0 overflow-hidden">
									<img
										src={project.image}
										alt={`${project.title} application preview`}
										loading="lazy"
										className="absolute inset-0 w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
									/>
								</div>

                            {/* Project Content */}
                            <div className="p-4 flex flex-col flex-1 text-left">

                                {/* Title and Category */}
                                <div className="flex items-start justify-between gap-3 mb-3">

                                    <div className="min-w-0">
                                        <h3 className="text-xl font-semibold tracking-tight">
                                            {project.title}
                                        </h3>

                                        <p className="text-xs text-muted-foreground mt-0.5">
                                            {project.subtitle}
                                        </p>
                                    </div>

                                    <span className="shrink-0 flex items-center gap-1 text-[11px] font-medium text-primary mt-1">
                                        <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                                        {project.category}
                                    </span>

                                </div>

                                {/* Description */}
                                <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                                    {project.description}
                                </p>

                                {/* Minimal Technology Stack */}
                                <div className="flex flex-wrap items-center gap-x-2 gap-y-1 mb-4">
                                    {project.tags.map((tag, index) => (
                                        <span
                                            key={tag}
                                            className="inline-flex items-center gap-2 text-[12px] font-medium text-muted-foreground"
                                        >
                                            {index !== 0 && (
                                                <span className="text-primary/50">
                                                    ·
                                                </span>
                                            )}
                                            {tag}
                                        </span>
                                    ))}
                                </div>

                                {/* Project Links */}
                                <div className="flex justify-between items-center gap-4 mt-auto pt-3 border-t border-border">

                                    <a
                                        href={project.demoUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        aria-label={`View ${project.title} live demo`}
                                        className="flex items-center gap-1.5 text-xs font-medium text-foreground/80 hover:text-primary transition-colors duration-300"
                                    >
                                        <ExternalLink size={14} />
                                        Live Demo
                                    </a>

                                    <a
                                        href={project.githubUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        aria-label={`View ${project.title} source code`}
                                        className="flex items-center gap-1.5 text-xs font-medium text-foreground/80 hover:text-primary transition-colors duration-300"
                                    >
                                        <Github size={14} />
                                        Source Code
                                    </a>

                                </div>
                            </div>
                        </article>
                    ))}

                </div>

                {/* GitHub Button */}
                <div className="text-center mt-10">
                    <a
                        className="cosmic-button w-fit flex items-center mx-auto gap-2"
                        href="https://github.com/nixxiva"
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        Explore My GitHub
                        <ArrowRight size={16} />
                    </a>
                </div>

            </div>
        </section>
    );
};