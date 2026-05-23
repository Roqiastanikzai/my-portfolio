
const quotes = [
    "The only way to do great work is to love what you do.",
    "Bugs are not just unexpected features waiting to be Discovered.",
    "Simplicity is the soul of efficiency."
];
const randomQuote = quotes[Math.floor(Math.random() * quotes.length)];
const Header = ({WelcomeMessage}) =>{

    return (
        <header style={styles.header}>
            <h1 style={{ color: '#333' }}>Hello, I am Roqia Stanikzai</h1>
            <p style={styles.msg}>{WelcomeMessage}</p>
            <p style={styles.quote}><em>"{randomQuote}</em></p>
        </header>
    );
};
const styles = {
    header:{padding:'8rem 2rem',textAlign:'center',background:'#f4f4f4',color:'#333'},
    msg: {fontSize:'1.2rem'},
    quote:{color:'grey',marginTop:'1rem',fontStyle:'italic'}
};
export default Header;