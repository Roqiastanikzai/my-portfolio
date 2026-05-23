
const Navbar = () =>{
    return (
        <nav style={styles.nav}>
            <h2 style={styles.logo}>DevPortfolio</h2>
            <div style={styles.links}>
                <a href="#home" style={styles.link}>Home</a>
                <a href="#about" style={styles.link}>About</a>
                <a href="#projects" style={styles.link}>Projects</a>
                <a href="#contact" style={styles.link}>Contact</a>
            </div>
        </nav>
    );
};
const styles = {
  nav: {
    display: 'flex',
    justifyContent: 'space-between',
    padding: '1rem 2rem',
    background: '#333',
    color: 'white'
  },
  logo: { margin: 0 },
  links: { display: 'flex', gap: '1.5rem' },
  link: { color: 'white', textDecoration: 'none', fontWeight: 'bold' }
};
export default Navbar;