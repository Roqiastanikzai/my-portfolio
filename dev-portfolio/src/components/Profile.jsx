
const Profile = ({photo, title, bio  })=>{
    return(
        <section style={styles.container}>
            <img src={photo} alt={title}style={styles.avatar}/> 
            <h2>{title}</h2>
            <p style={styles.bio}>{bio}</p>
        </section>
    );
};
const styles = {
    container: {textAlign:'center',padding:'2rem',maxwidth:'600px',margin:'0 auto'},
    avatar:{width:'150px',height:'150px',borderRadius:'50%',objectFit:'cover'},
    bio:{color:'#555',lineHeight:'1.6'}
};
export default Profile;