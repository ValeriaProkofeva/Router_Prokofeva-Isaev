import styles from './Article.module.css'
import TextZag from '../TextZag/TextZag'
import Section1 from './Section/Section'
import Section2 from './Section/Section2'
import Section3 from './SectionRight/Section3'
import Section4 from './SectionRight/Section4'



function Artic() {

    return (
        <>
            <div className={styles.Back}>
                <img src="img/phone.webp" alt="" />
                </div>
                <div className={styles.Cont}>
                    <TextZag></TextZag>
                    <div className={styles.Sections}>
                        <div className={styles.Artic}>
                            <Section1 />
                            <Section2 />
                        </div>
                        <div className={styles.ArticRight}>
                            <Section3 />
                            <Section4 />
                        </div>
                    </div>
                </div>
        </>
    )
}

export default Artic