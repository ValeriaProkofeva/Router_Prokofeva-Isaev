import styles from "./Ad.module.css"

function Ad() {

    return (
        <>
            <div className={styles.Box}>
                <div className={styles.Inner}>
                    <div className={styles.Info}>
                        <div className={styles.Text}>
                            <p>Join over <span className={styles.Texts}>400,000</span> accounts</p>
                            <p className={styles.Textz}>Download Sable: effortless, borderless banking for a <br /> more connected world.</p>
                        </div>
                        <div className={styles.Links}>
                            <div className={styles.Link}>
                                <div className={styles.Img}>
                                    <img src="/img/GoogleApp.svg" alt="" />
                                </div>
                                <div className={styles.LinkText}>
                                    <p>Get it on</p>
                                    <p className={styles.Name}>Google Play</p>
                                </div>
                            </div>
                            <div className={styles.Link}>
                                <div className={styles.Img}>
                                    <img src="/img/AppStore.svg" alt="" />
                                </div>
                                <div className={styles.LinkText}>
                                    <p>Dowload in the</p>
                                    <p className={styles.Name}>App Store</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Ad                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          