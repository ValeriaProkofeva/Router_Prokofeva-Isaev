
import styles from './BrandsRight.module.css'

function BrandsRight() {

    return (
        <>
       <div className={styles.Right}>
        <img src="img/brands.png" className={styles.BrandsImg} alt="Brands" loading='lazy' />
       </div>
        </>
    )
}

export default BrandsRight