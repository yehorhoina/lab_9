import { useState } from 'react';
import ProjectCard from '../components/ProjectCard';
import { projectsData } from '../data/projects';

function Home() {
    const [filter, setFilter] = useState("all");

    // Реактивна фільтрація
    const filteredProjects = filter === "all" 
        ? projectsData 
        : projectsData.filter(p => p.category === filter);

    return (
        <>
            <section id="skills" className="section">
                <h2>Навички</h2>
                <div className="grid-two">
                    <article className="card">
                        <h3>Стек технологій</h3>
                        <ul>
                            <li>Python</li>
                            <li>С++</li>
                            <li>HTML / CSS</li>
                        </ul>
                    </article>
                    <article className="card">
                        <h3>Soft Skills</h3>
                        <ul>
                            <li>Photoshop</li>
                            <li>After Effects</li>
                            <li>Illustrator</li>
                        </ul>
                    </article>
                </div>
            </section>

            <section id="projects" className="section section-alt">
                <h2>Проєкти</h2>
                <p>Круті проєкти які ні ви, ні я навіть уявити не можу.</p>

                <div id="filterButtons" style={{ display: "flex", gap: "10px", justifyContent: "center", marginBottom: "20px" }}>
                    <button className={`badge ${filter === "all" ? "active" : ""}`} onClick={() => setFilter("all")} style={{ cursor: "pointer", border: "none" }}>Всі</button>
                    <button className={`badge ${filter === "web" ? "active" : ""}`} onClick={() => setFilter("web")} style={{ cursor: "pointer", border: "none" }}>Веб-дизайн</button>
                    <button className={`badge ${filter === "cpp" ? "active" : ""}`} onClick={() => setFilter("cpp")} style={{ cursor: "pointer", border: "none" }}>C++</button>
                </div>

                <div id="projectsList" className="grid-two">
                    {filteredProjects.map(project => (
                        <ProjectCard key={project.id} {...project} />
                    ))}
                </div>
            </section>

            <section id="education" className="section">
                <h2>Освіта</h2>
                <div className="grid-two">
                    <article className="card">
                        <h3>КПІ ім. Ігоря Сікорського</h3>
                        <p><strong>Спеціальність:</strong> Біомедична інженерія (Бакалавр)</p>
                        <p><strong>Період:</strong> 2024 — 2028</p>
                    </article>
                </div>
            </section>
        </>
    );
}
export default Home;