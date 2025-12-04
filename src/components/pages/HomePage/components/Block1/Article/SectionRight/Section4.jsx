import styles from './SectionRight.module.css'


function Section4() {

    return (
        <>
            <div className={styles.ContSect}>
                <img className={styles.imgSect} src="/img/global.svg" loading='lazy' alt="reward" />
                <p className={styles.zag}>Bank like a global citizen with Sable.</p>
                <p className={styles.sectxt}>Start building credit before you even enter the country. Non-U.S. citizens can apply with their passport and visa.</p>
            </div>
        </>
    )
}

export default Section4