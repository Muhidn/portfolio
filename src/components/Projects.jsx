function Projects({ projects }) {
  return (
    <div>
      {projects.map((project, index) => (
        <div key={index}>
          <h3>{project.title}</h3>
          <p>{project.description}</p>
          <small>{project.tech}</small>
        </div>
      ))}
    </div>
  );
}
export default Projects;