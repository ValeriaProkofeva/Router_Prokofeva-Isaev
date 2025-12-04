import styles from './BrandsLeftList.module.css'
import SectionOne from './ListSection/SectionOne'
import SectionTwo from './ListSection/SectionTwo'
import SectionThree from './ListSection/SectionThree'

function BrendsLeftList() {

    return (
        <>
       <div className={styles.LeftSection}>
        <SectionOne></SectionOne>
        <SectionTwo></SectionTwo>
        <SectionThree></SectionThree>
       </div>
        </>
    )
}

export default BrendsLeftList