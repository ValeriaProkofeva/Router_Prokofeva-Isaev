import styles from './Cards.module.css'

function Cards() {

    return (
        <>
            <div className={styles.Card}>
                <div className={styles.CardsCont}>
                    <img className={styles.CardsImg} src="img/card.webp" loading='lazy' alt="card" />
                    <p className={styles.CardsTxt}>Sable Secured <br /> Credit & Debit Card</p>
                </div>
                <div className={styles.CardsCont}>
                    <img className={styles.CardsImg2} src="img/card2.webp" loading='lazy' alt="card" />
                    <p className={styles.CardsTxt}>Sable Debit <br /> Card</p>
                </div>
            </div>
        </>
    )
}

export default Cards