import { Link } from 'react-router-dom'
import styles from './Nav.module.css'

function Nav() {

    return (
        <>
            <div className={styles.Navig}>
                <div className={styles.Logo}>
                   <Link to="/"> <img src="/img/Logo.webp" loading='lazy' alt="" /></Link>
                </div>
                <div className={styles.Navs}>
                    <ul>
                       <Link to="/Credit"><li>CREDIT</li></Link> 
                        <li>DEBIT</li>
                        <li>APP</li>
                        <li>LEARN</li>
                    </ul>
                </div>
                <div className={styles.Butns}>
                    <button className={styles.Butens}>PROFILE</button>
                </div>
            </div>
        </>
    )
}

export default Nav
