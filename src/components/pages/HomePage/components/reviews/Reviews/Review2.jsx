import styles from './Review.module.css'


function Review2() {

    return (
        <>
            <div className={styles.Review}>
                <img className={styles.Image} src="/img/ReviewsImage.svg" alt="" />
                <div className={styles.Inner}>
                    <p>Fantastic customer service. I shifted from a traditional bank to Sable [and] Sable’s customer service helped me answer all the questions that I needed to switch.</p>
                    <div className={styles.UnderlineUser}>
                        <div className={styles.Line}></div>
                        <p>K Oiwake</p>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Review2