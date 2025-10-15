import { useState } from "react";
import { NavLink as Link } from 'react-router-dom';
import { FaReact, FaBars, FaTimes } from "react-icons/fa";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <div className='w-full bg-blue-700 fixed top-0 z-10'>
      <div className='text-white flex justify-between items-center gap-5 pt-3 pb-4.5 px-4 sm:px-5'>
        <div className='flex justify-between items-center gap-1'>
          <FaReact className="text-white" size={30} />
          <Link className='text-md text-center uppercase leading-5'>React <span className='block text-blue-200 text-xs leading-3'>Angola</span></Link>
        </div>
        <div className="sm:hidden">
          <button className="text-white pt-1" onClick={handleMenu}>
            {!isMenuOpen ? (
              <FaBars className="fas fa-bars text-white text-2xl" />
            ) : (
              <FaTimes className="fas fa-times text-white text-2xl" />
            )}
          </button>
        </div>
        <ul className="hidden text-sm sm:flex space-x-4">
          <li>
            <Link 
              to='/'
              className={({ isActive }) =>
                isActive
                  ? "bg-orange-600 text-white px-3 pt-0.5 pb-1.5 rounded"
                  : "text-white"
              }
            > 
              Home
            </Link>
          </li>
          <li>
            <Link 
              to='/about'
              className={({ isActive }) =>
                isActive
                  ? "bg-orange-600 text-white px-3 pt-0.5 pb-1.5 rounded"
                  : "text-white"
              }
            >
              About
            </Link>
          </li>
          <li>
            <Link 
              to='/lodging'
              className={({ isActive }) =>
                isActive
                  ? "bg-orange-600 text-white px-3 pt-0.5 pb-1.5 rounded"
                  : "text-white"
              }
            >
              Lodging
            </Link>            
          </li>
        </ul>
      </div>
      {isMenuOpen ? (
        <ul className="bg-blue-300 text-sm flex justify-around items-center md:hidden mb-5 py-2">
          <li className="py-2">
            <Link
              to="/"
              className={({ isActive }) =>
                isActive
                  ? "bg-orange-600 text-white px-3 pt-0.5 pb-1.5 rounded"
                  : "text-orange-600"
              }
            >
              Home
            </Link>
          </li>
          <li className="py-2">
            <Link
              to="/about"
              className={({ isActive }) =>
                isActive
                  ? "bg-orange-600 text-white px-3 pt-0.5 pb-1.5 rounded"
                  : "text-orange-600"
              }
            >
              About
            </Link>
          </li>
          <li className="py-2">
            <Link
              to="/lodging"
              className={({ isActive }) =>
                isActive
                  ? "bg-orange-600 text-white px-3 pt-0.5 pb-1.5 rounded"
                  : "text-orange-600"
              }
            >
              Lodging
            </Link>
          </li>
        </ul>
      ) : null}
    </div>
  )
}

export default Header;