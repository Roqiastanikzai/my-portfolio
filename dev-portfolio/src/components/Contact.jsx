const Contact = ()=>{
    return (
        <section section id = "contact"style={styles.section}>
            <h2 style={styles.heading}>Contact Me</h2>
            <p style={styles.text}>Feel free to reach out to me for collaboration or opportunities!</p>
            <div style={styles.infoContainer}>
                <p style={styles.text}>
                    <strong>Email:</strong>{''}
                    <a href="mailto:your.roqiastanikzai5@gmail.com">your.roqiastanikzai5@gmail.com</a>
                </p>
                <p style={styles.text}>
                    <strong>Phone:</strong>{''}
                    <a href="tel:0764927235"style={styles.link}>0764927235</a>
                </p>
            </div>
            </section>
    );
};
const styles = {
    section:{
        padding:'60px 20px',
        textAlign:'center',
        background:'#f9f9f9', // change this to match your site's theme
        color:'#333'
    },
    heading:{
        fontSize:'2rem',
        marginBottom:'20px'
    },
    text:{
        fontSize:'1.1rem',
        margin:'10px 0'
    },
    infoContainer:{
        marginTop:'20px'
    },
    link:{
        color:'#007acc',
        textDecoration:'none',
        fontWeight:'bold',
    },
};
export default Contact;