import styles from './Section.module.css'


function Section1() {

    return (
        <>
            <div className={styles.ContSect}>
                <img className={styles.imgSect} src="/img/card.svg" loading='lazy' alt="card" />
                <p className={styles.zag}>Get a secured credit card and bank account in 5 minutes.</p>
                <p className={styles.sectxt}>No credit history, credit check, or minimum deposit required.</p>
            </div>
        </>
    )
}

export default Section1