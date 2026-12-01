import { Link } from "react-router-dom";
function Navbar () {
    return (
        <nav>
            
                {/* <a href="/">Home</a>
                <a href="/About">Students</a>
                <a href="/services">Courses</a>
                <a href="/contact">Contact</a> */}
                <Link to="/">Home</Link>
                <Link to="/Students">Students</Link>
                <Link to="/Courses">Courses</Link>
                <Link to="/Contact">Contact</Link>

            
        </nav>
    );
}
export default Navbar;