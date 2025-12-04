import styles from './Links.module.css'


function Link() {

    return (
        <>
            <div className={styles.Block}>
                <div className={styles.Left}>
                    <div className={styles.Credit}>
                        <p>Sable Credit</p>
                        <div className={styles.ONE}>
                            <p>Sable ONE Credit</p>
                            <p>Credit Score <span className={styles.Span}>Coming Soon</span> </p>
                        </div>
                    </div>
                    <div className={styles.Debit}>
                        <p>Sable Debit</p>
                        <p>App</p>
                        <p>Learn</p>
                    </div>
                    <div className={styles.FAQ}>
                        <p>FAQs</p>
                        <p>About Sable</p>
                    </div>
                </div>

                <div className={styles.Contacts}>
                    <p>Contact</p>
                    <div className={styles.Links}>
                        <p>Email: help@sablecard.com</p>
                        <p>Location: New York, NY</p>
                    </div>
                </div>
                <div className={styles.Logo}>
                    <img className={styles.Img} src="/public/img/LogoFoot.svg" alt="" />
                    <p>© Sable Money Inc, all rights reserved.</p>
                </div>
            </div>
        </>
    )
}

export default Link