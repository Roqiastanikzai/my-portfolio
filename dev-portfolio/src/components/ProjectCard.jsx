
import TechBadge from './TechBadge';
const ProjectCard = ({project, isDarkMode})=>{
    const cardStyle = {
        border:isDarkMode ? '1px solid #444':'1px solid #ddd',
        background:isDarkMode ? '#222':'#fff',
        color:isDarkMode ? '#fff':'#333',
        padding:'1.5rem',
        borderRadius:'8px',
        maxWidth:'100%',
        position:'relative',
        boxShadow:'0 4px 6px rgba(0,0,0,0.5)'
    };
    return(
        <div style={cardStyle}>
            {project.featured && (
                <span style={{position:'absolute',top:'10px',right:'10px',background:'gold',padding:'2px 8px',borderRadius:'4px',fontSize:'0.8rem'}}>*Featured</span>
            )}
            <img src={project.image} alt={project.name} style={{width:'100%',borderRadius:'4px'}} />
            <h3>{project.name}</h3>
            <p>{project.description}</p>
            <div style={{display:'flex',gap:'0.5rem',flexWrap:'wrap',margin:'1rem 0'}}>
                {project.techStack.map((tech, i) => (
                    <TechBadge key={i} tech={tech} isDarkMode={isDarkMode} />
                ))}
            </div>
            <a href={project.link} target="_blank" rel="noopener noreferrer" style={{color:'#0066cc',textDecoration:'none',fontWeight:'bold'}}>
                View Code
            </a>
            </div>
    );
};
export default ProjectCard;