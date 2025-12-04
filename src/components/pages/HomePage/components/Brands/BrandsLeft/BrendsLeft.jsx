import BrendsLeftList from './BrandsLeftList/BrandsLeftList'
import styles from './BrandsLeft.module.css'

function BrendsLeft() {

    return (
        <>
       <div className={styles.Left}>
        <BrendsLeftList></BrendsLeftList>
       </div>
        </>
    )
}

export default BrendsLeft