import Title from "./Title/Title"
import Cards from "./Cards/Cards"
import Table from "./Table/Table"
import Butns from "./Table/Buttons/Buttons"
import styles from './Compare.module.css'

function Compar() {

    return (
        <>
            <div className={styles.CompareCont}>
            <Title></Title>
            <Cards></Cards>
            <Table></Table>
            <Butns></Butns>
            </div>
        </>
    )
}

export default Compar