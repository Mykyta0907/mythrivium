import PropTypes from 'prop-types'
import './DragAndScrollPop.scss';

export default function DragAndScrollPop ({children,ref, onMouseDown, onMouseMove, onMouseUp, onMouseLeave}) {

    return (
        <div ref={ref} onMouseDown = {onMouseDown} onMouseMove = {onMouseMove} onMouseUp = {onMouseUp}
            onMouseLeave = {onMouseLeave} className = 'pop-drag-container'>
            {children}
        </div>
    )
}

DragAndScrollPop.propTypes = {
    children: PropTypes.node.isRequired,
    onMouseDown: PropTypes.func.isRequired,
    onMouseMove: PropTypes.func.isRequired,
    onMouseUp: PropTypes.func.isRequired,
    onMouseLeave: PropTypes.func.isRequired,
    ref: PropTypes.any
}