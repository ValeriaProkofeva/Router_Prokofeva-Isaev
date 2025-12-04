import styles from './SectionRight.module.css'


function Section3() {

    return (
        <>
            <div className={styles.ContSect}>
                <img className={styles.imgSect} src="/img/comp.svg" loading='lazy' alt="reward" />
                <p className={styles.zag}>Build your U.S. credit</p>
                <p className={styles.sectxt}>We believe in forming positive habits. Build your U.S. credit with Sable</p>
            </div>
        </>
    )
}

export default Section3