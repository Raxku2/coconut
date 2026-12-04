import LeargeFooter_1 from "../footer/LeargeFooter_1";
import Header_1 from "../headers/Header_1";

function InfoLayout(props) {

    return (
        <>
            <Header_1 />
            {
                props.children
            }
            <LeargeFooter_1 />
        </>

    );
}
export default InfoLayout;