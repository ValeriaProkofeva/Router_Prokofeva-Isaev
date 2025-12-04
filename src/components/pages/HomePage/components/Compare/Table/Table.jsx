import styles from './Table.module.css'

function Table() {

    return (
        <>
            <div className={styles.TableCont}>
                <div className={styles.TableRow}>
                    <p className={styles.Tabletxt}>No monthly fees or minimum balance</p>
                    <div className={styles.TableImgCont}>
                        <img src="img/check.svg" alt="check" loading='lazy' className={styles.TableImg} />
                        <img src="img/check.svg" alt="check" loading='lazy' className={styles.TableImg} />
                    </div>
                </div>

                <div className={styles.TableRow}>
                    <p className={styles.Tabletxt}>Deposits FDIC insured up to $250,000</p>
                    <div className={styles.TableImgCont}>
                        <img src="img/check.svg" alt="check" loading='lazy' className={styles.TableImg} />
                        <img src="img/check.svg" alt="check" loading='lazy' className={styles.TableImg} />
                    </div>
                </div>

                <div className={styles.TableRow}>
                    <p className={styles.Tabletxt}>Rewards, cash back & card perks</p>
                    <div className={styles.TableImgCont}>
                        <img src="img/check.svg" alt="check" loading='lazy' className={styles.TableImg} />
                        <img src="img/check.svg" alt="check" loading='lazy' className={styles.TableImg} />
                    </div>
                </div>

                <div className={styles.TableRow}>
                    <p className={styles.Tabletxt}>Send checks & transfer money for free</p>
                    <div className={styles.TableImgCont}>
                        <img src="img/check.svg" alt="check" loading='lazy' className={styles.TableImg} />
                        <img src="img/check.svg" alt="check" loading='lazy' className={styles.TableImg} />
                    </div>
                </div>

                <div className={styles.TableRow}>
                    <p className={styles.Tabletxt}>Build credit history from Day 1</p>
                    <div className={styles.TableImgCont}>
                        <img src="img/check.svg" alt="check" loading='lazy' className={styles.TableImg} />
                        <img src="img/blocking.svg" alt="blocking" loading='lazy' className={styles.TableImg} />
                    </div>
                </div>

                <div className={styles.TableRow}>
                    <p className={styles.Tabletxt}>No credit check required for sign up</p>
                    <div className={styles.TableImgCont}>
                        <img src="img/check.svg" alt="check" loading='lazy' className={styles.TableImg} />
                        <img src="img/blocking.svg" alt="blocking" loading='lazy' className={styles.TableImg} />
                    </div>
                </div>

                <div className={styles.TableRow}>
                    <p className={styles.Tabletxt}>Cost per year</p>
                    <div className={styles.TablePriceCont}>
                    <p className={styles.TablePrice}>$0 <span>/year</span></p>
                    <p className={styles.TablePrice}>$0 <span>/year</span></p>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Table