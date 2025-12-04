import Nav from './Nav/Nav'
import SectionHeader1 from './SectionHeader1/SectionHeader1'
import SectionHeader2 from './SectionHeader2/SectionHeader2'

import styles from './Header.module.css'


function Header() {

    return (
        <>
            <div className={styles.Head}>
                <div className={styles.Nav}> <Nav></Nav></div>
                <div className={styles}><SectionHeader1></SectionHeader1></div>
                <div className={styles.Bts}><button className={styles.Button}>EXPLORE</button></div>
                <div className={styles.FDIC}><SectionHeader2></SectionHeader2></div>
            </div>
        </>
    )
}

export default Header
