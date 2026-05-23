
const Footer=()=>{
    return(
        <footer style={styles.footer}>
            <p>&copy;{new Date().getFullYear()}Roqia stanikzai.All rights reserved.</p>
            <div>
                <a href="https://github.com/yourusername" target="_blank" rel="noopener noreferrer">GitHub</a>
                <a href="https://linkedin.com/in/yourusername" target="_blank" rel="noopener noreferrer">LinkedIn</a>
            </div>
        </footer>
    );
};
const styles={
    footer:{textAlign:'center',padding:'2rem',background:'#333',color:'white',marginTop:'2rem'},
    link:{color:'white',margin:'0 0.5rem',textDecoration:'none'}
};
export default Footer;