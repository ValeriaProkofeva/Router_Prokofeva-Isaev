import styles from './Section.module.css'


function Section2() {

    return (
        <>
            <div className={styles.ContSect}>
                <img className={styles.imgSect} src="/img/cub.svg" loading='lazy' alt="reward" />
                <p className={styles.zag}>The only premium card for building credit.</p>
                <p className={styles.sectxt}>2% unlimited cash back on your favorite brands, 2X first year cash back match, premium benefits and more!</p>
            </div>
        </>
    )
}

export default Section2