import {Link} from 'react-router'
function Navbar(){
    return(
        <div className="flex justify-center gap-4 mb-6 bg-gray-100 p-3 rounded">
            <Link to={'/'} className="font-extrabold hover:text-blue-500 transition duration-300">Form</Link>
            <Link to={'/products'} className="font-extrabold hover:text-blue-500 transition duration-300">Products</Link>
        </div>
    )
}
export default Navbar