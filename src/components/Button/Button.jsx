import classes from'./Button.module.css'
// import './Button.css'

export default function Button({ children, isActive, ...props}){
    return (
        <button 
        {...props} 
        className={
            isActive ? `${classes.button} ${classes.active}` : classes.button
        }
        >
        { children }
        </button>
    )
}
// export default function Button({ children, onClick, isActive}){
//     return (
//         <button className={isActive ? 'button active' : 'button'} onClick={onClick}>
//             { children }
//         </button>
//     )
// }