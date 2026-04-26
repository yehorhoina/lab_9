function ProjectCard({ title, desc, img, link }) {
    return (
        <article className="card proj-card">
            <img src={img} alt={title} />
            <div className="proj-cont">
                <h3>{title}</h3>
                <p>{desc}</p>
                <a href={link} className="btn" target="_blank" rel="noopener noreferrer">Репозиторій</a>
            </div>
        </article>
    );
}
export default ProjectCard;