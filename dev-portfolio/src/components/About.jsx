import { useState } from 'react';
const About = () => {
    const [showMore, setShowMore] = useState(false);
    const hobbies = ["Badminton", "Cooking", "Sewing"];

    return (
        <section style={styles.section}>
            <h2>About Me</h2>
            <p>I am a passionate developer with experience in creating web applications. I enjoy solving problems and learning new technologies.</p>
            <p>When I'm not coding, you can find me playing badminton, cooking, or sewing.</p>

            {showMore && (
                <p style={styles.moreText}>
                    My journey in tech started with a curiosity for how things work. I have worked on various projects, from small personal websites to larger applications. I am always eager to take on new challenges and collaborate with others in the tech community.
                </p>
            )}

            <button style={styles.btn} onClick={() => setShowMore(!showMore)}>
                {showMore ? 'show less' : 'show more'}
            </button>

            <h3>My Hobbies</h3>
            <ul>
                {hobbies.map((h) => (
                    <li key={h}>{h}</li>
                ))}
            </ul>
        </section>
    );
};

const styles = {
    section: { padding: 20 },
    moreText: { marginTop: 10 },
    btn: { marginTop: 10 },
    list:{paddingLeft:'20px'}
};

export default About;