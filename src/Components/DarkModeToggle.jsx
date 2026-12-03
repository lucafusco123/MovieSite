import './DarkModeToggle.css'
const DarkModeToggle = ({isDarkMode, setDarkMode}) =>{
    return(
        <label className='toggle-switch'>
            <input type="checkbox" 
            checked={isDarkMode} 
            onChange={() => setDarkMode((prev) => !prev)} 
            />
            <span className='slider' />


        </label>
    )

}
export default DarkModeToggle