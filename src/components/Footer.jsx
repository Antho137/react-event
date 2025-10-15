import { Link } from 'react-router-dom';
import { FaFacebook, FaLinkedinIn, FaWhatsapp } from "react-icons/fa";

const Footer = () => {
  let today = new Date();
  let year = today.getFullYear();

  return (    
    <div className='w-full bg-orange-600 text-white flex justify-between items-center pt-3 pb-4.5 px-4 sm:px-5'>
      <div>
        <Link className='text-sm'>React <span className='text-blue-200 text-sm uppercase'>Angola</span><small className='block text-xs'>Copyright &copy; <span className="year">{year}</span></small></Link>
      </div>
      <div className='text-sm flex justify-between items-center gap-2 sm:gap-4 sm:pr-10' id='footer-menu'>
        <Link to='/'>Home</Link>
        <Link to='/about'>About</Link>
        <Link to='/lodging'>Lodging</Link>
      </div>
      <div className="flex justify-center items-center gap-4">
        <Link to="#">
          <FaFacebook className="text-white" size={20} />
        </Link>
        <Link to="#">
          <FaLinkedinIn className="text-white" size={20} />
        </Link>
        <Link to="#">
          <FaWhatsapp className="text-white" size={20} />
        </Link>
      </div>
    </div>
  )
}

export default Footer;