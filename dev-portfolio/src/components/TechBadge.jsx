
const TechBadge = ({tech, isDarkMode })=>{
    return(
        <span style={{
            background: isDarkMode ? '#444':'#eee',
            color: isDarkMode ? '#fff':'#333',
            padding:'4px 10px',
            borderRadius:'4px',
            fontSize:'0.8rem',
fontWeight:'500'
        }}>
            {tech}
            </span>
    );
};
export default TechBadge;