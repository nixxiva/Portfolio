import { Code, User, Briefcase } from "lucide-react";

export const AboutSection = () => {
    return (
    <section id="about" className="py-24 px-4 relative">
        {" "}
        <div className="container mx-auto max-w-5xl">
            <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
                About <span className="text-primary"> Me</span>
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                <div className="space-y-6">
                    <h3 className="text-2xl font-semibold">
                        My Journey as a Developer
                    </h3>

                    <p className="text-muted-foreground">
                        My journey into software development began with a curiosity about how technology works and a desire to build solutions that make everyday tasks easier. I completed a Full-Stack Web Development bootcamp and TESDA Programming (Java) NC III training, which strengthened my foundation in programming and application development.
                    </p>

                    <p className="text-muted-foreground">
                        I am currently working as an intern, gaining hands-on industry experience, expanding my technical knowledge, and developing my professional skills in a collaborative environment. Alongside my internship, I continue to build personal projects, explore modern technologies, and develop AI-powered applications.

                        I am committed to continuous learning, writing clean and maintainable code, and delivering practical solutions. I look forward to pursuing a full-time opportunity where I can contribute my skills and grow as a software developer.                            
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4 pt-4 justify-center">
                        <a href="#contact" className="cosmic-button">
                            Get In Touch
                        </a>

                        <a href="/resume/CV_SarahBustinera_2026.pdf" target="_blank" className="px-6 py-2 rounded-full border border-primary text-primary hover:bg-primary/10 transition-colors duration-300">
														Download CV
                        </a>
                    </div>
                </div>

                <div className="grid grid-cols-1 gap-6">
                    <div className="gradient-border p-6 card-hover">
                        <div className="flex items-start gap-4">
                            <div className="p-3 rounded-full bg-primary/10">
                                <Code className="h-6 w-6 text-primary"/>
                            </div>
                            <div className="text-left">
                                <h4 className="font-semibold text-lg">💻 Full-Stack Development</h4>
                                <p>Building complete web applications, from responsive user interfaces to backend services, APIs, and database management.</p>
                            </div>
                        </div>
                    </div>

                    <div className="gradient-border p-6 card-hover">
                        <div className="flex items-start gap-4">
                            <div className="p-3 rounded-full bg-primary/10">
                                <User className="h-6 w-6 text-primary"/>
                            </div>
                            <div className="text-left">
                                <h4 className="font-semibold text-lg">🤖 AI & Automation</h4>
                                <p>Exploring artificial intelligence and integrating AI-powered features to simplify tasks and improve application functionality.</p>
                            </div>
                        </div>
                    </div>
                    
                    <div className="gradient-border p-6 card-hover">
                        <div className="flex items-start gap-4">
                            <div className="p-3 rounded-full bg-primary/10">
                                <Briefcase className="h-6 w-6 text-primary"/>
                            </div>
                            <div className="text-left">
                                <h4 className="font-semibold text-lg">🧩 Problem-Solving & Collaboration</h4>
                                <p>Breaking down complex problems, debugging applications, and collaborating with others to develop reliable software solutions.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>
    );
};
