import styles from './Review.module.css'


function Review1() {

    return (
        <>
            <div className={styles.Review}>
                <img className={styles.Image} src="/img/ReviewsImage.svg" alt="" />
                <div className={styles.Inner}>
                    <p>The best bank for immigrants in the US. Thank you Sable! I have nothing but good things to say about you!</p>
                    <div className={styles.UnderlineUser}>
                        <div className={styles.Line}></div>
                        <p>E Berhe</p>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Review1