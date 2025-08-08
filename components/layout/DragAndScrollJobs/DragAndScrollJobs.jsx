import './DragAndScrollJobs.scss';

export default function DragAndScrollJobs ({children, ref, onMouseDown, onMouseMove, onMouseUp, onMouseLeave}) {
    return (
        <div className = 'scroll-container' ref = {ref} onMouseDown = {onMouseDown} onMouseMove = {onMouseMove}
            onMouseUp = {onMouseUp} onMouseLeave = {onMouseLeave}>
            {children}
        </div>
    )
}