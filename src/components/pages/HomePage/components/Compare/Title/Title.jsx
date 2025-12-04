import styles from './Title.module.css'

function Title() {

    return (
        <>
        <div className={styles.TitleBack}>
            <div className={styles.Title}>
                <p className={styles.TitleTxt}>Compare Sable</p>
                <img src="img/point.svg" alt="" />
                <p className={styles.TitleTxt}>Compare Sable</p>
            </div>
            </div>
        </>
    )
}

export default Title