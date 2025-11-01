import {usePopNavigation} from "@/hooks/usePopNavigation";
import {useRouteToJobs} from "@/hooks/useRouteToJobs";
import SocialList from "@/components/shared/social-list/SocialList";
import {getNextPage, getPrevPage} from "@/helper/getPages";
import PropTypes from "prop-types";
import {memo} from "react";
import './Description.scss';

function DescriptionTable ({
    name,
    body,
    version,
    classDescription,
    classBody,
    classFooter,
    classBox,
    classBoxLeft,
    classBoxRight,
    classBtn,
    classBtnLeft,
    classPrevTxt,
    classNextTxt,
}) {
    const {
        handlePrev,
        getPath,
        handleNext
    } = usePopNavigation();
    const {routeToJobs} = useRouteToJobs();


    return (
        <article className = {classDescription}>
            {version === 'desktop'
                ?
                <>
                    <h2 className = 'description-name'>{name}</h2>
                    <button onClick = {routeToJobs} className = 'description-cross'>×</button>
                </>
                :
                null
            }
            <p className = {classBody}>{body}</p>
            <SocialList type = 'rotated'/>
            <div className = {classFooter}>
                <div className = {version === 'desktop' ? classBox : `${classBox} ${classBoxLeft}`}>
                    <button onClick = {handlePrev}
                        className = {version === 'desktop' ? classBtn : `${classBtn} ${classBtnLeft}`}>prev
                    </button>
                    <strong className = {version === 'desktop' ? null : classPrevTxt}>{getPrevPage(getPath)}</strong>
                </div>
                <div className = {version === 'desktop' ? classBox : `${classBox} ${classBoxRight}`}>
                    <button onClick = {handleNext} className = 'btn-style'>next</button>
                    <strong className = {version === 'desktop' ? null : classNextTxt}>{getNextPage(getPath)}</strong>
                </div>
            </div>
        </article>
    )
}

DescriptionTable.propTypes = {
    name: PropTypes.string,
    body: PropTypes.string,
    version: PropTypes.string.isRequired,
    classDescription: PropTypes.string.isRequired,
    classBody: PropTypes.string.isRequired,
    classFooter: PropTypes.string.isRequired,
    classBox: PropTypes.string,
    classBoxLeft: PropTypes.string,
    classBoxRight: PropTypes.string,
    classBtn: PropTypes.string.isRequired,
    classBtnLeft: PropTypes.string,
    classPrevTxt: PropTypes.string,
    classNextTxt: PropTypes.string,
}

export default memo(DescriptionTable)