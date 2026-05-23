
import ProjectCard from './ProjectCard';
const Project = ({isDarkMode}) =>{
    const projectList = [
        {
            name: "Personal Portfolio",
            description: "A responsive portfolio website built with React to showcase my projects and skills.",
            link: "https://github.com/yourusername/personal-portfolio",
            image:"https://placeholder.com",
            techStack:["React","Node.js","CSS"],
            featured: true
        },
        {
            name: "E-commerce Store",
            description: "An online store built with MERN stack, featuring user authentication and payment integration.",
            link: "https://github.com/yourusername/e-commerce-store",
            image:"https://placeholder.com",
            techStack:["MongoDB","Express.js","React","Node.js"],
            featured: false
        },
{
            name: "Chat Application",
            description: "A real-time chat application using Socket.io and React.",
            link: "https://github.com/yourusername/chat-application",
            image:"https://placeholder.com",
            techStack:["React","Node.js","Socket.io"],
            featured: false
        }
    ];
    return(
        <section id="projects" style={{padding:'4rem 2rem', maxWidth:'1200px', margin:'0 auto'}}>
            <h2 style={{textAlign:'center',marginBottom:'2rem'}}>My Projects</h2>
{/*Flexbox Layout responsive conatiner*/}
            <div style={{display:'flex',gap:'2rem',flexWrap:'wrap',justifyContent:'center'}}>
                {projectList.map((project,index) => (
                    <ProjectCard key={index} project={project} isDarkMode={isDarkMode} />
                ))}
            </div>
        </section>
    );
}
export default Project;