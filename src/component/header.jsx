
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import logo from '../assets/images/logo.png';
import { navItems } from '../constant';
import MessageIcon from '../assets/icons/message';

export default function Header() {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  return (
    <nav className="bg-white shadow-sm relative z-50">
      <div className="container max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">

        {/* Logo */}
        <Link to="/">
          <img src={logo} alt="logo" className="h-16" />
        </Link>

        {/* Desktop Menu */}
        <ul className="hidden md:flex space-x-6">
          {navItems?.map((item) => (
            <li key={item.path}>
              <NavLink
                to={item.path}
                className={({ isActive }) =>
                  isActive
                    ? "text-gray-1 font-semibold text-lg"
                    : "text-black font-semibold text-lg"
                }
              >
                {item.name}
              </NavLink>
            </li>
          ))}
        </ul>

        {/* Desktop Button */}
        <button onClick={() => navigate('/quote')}  className="hidden md:flex bg-blue-1 text-black font-bold px-4 py-3 rounded-full items-center space-x-2">
          <span>Get A Quote</span>
          <span className="bg-black py-2 px-3 rounded-full">
            <MessageIcon className="text-blue-1" />
          </span>
        </button>

        {/* Mobile Hamburger */}
        <button
          className="md:hidden text-3xl bg-blue-1 px-2"
          onClick={() => setOpen(true)}
        >
          ☰
        </button>
      </div>

      {/* Overlay */}
      <div
        onClick={() => setOpen(false)}
        className={`fixed inset-0 bg-black/40 transition-opacity duration-300 ${open ? 'opacity-100 visible' : 'opacity-0 invisible'
          }`}
      />

      {/* Mobile Slide Menu */}
      <div
        className={`fixed top-0 left-0 h-full w-72 bg-white shadow-xl transform transition-transform duration-300 ease-in-out
        ${open ? 'translate-x-0' : '-translate-x-full'}`}
      >
        <div className="p-6 space-y-6 ">

          {/* Close Button */}
          <div className='flex justify-end'>
            <button
              className="text-2xl "
              onClick={() => setOpen(false)}
            >
              ✕
            </button>
          </div>


          {/* Nav Items */}
          <ul className="flex flex-col space-y-4">
            {navItems?.map((item) => (
              <li key={item.path}>
                <NavLink
                  to={item.path}
                  onClick={() => setOpen(false)}
                  className={({ isActive }) =>
                    isActive
                      ? "text-gray-1 font-semibold text-lg"
                      : "text-black font-semibold text-lg"
                  }
                >
                  {item.name}
                </NavLink>
              </li>
            ))}
          </ul>

          {/* Button */}
          <button onClick={() => navigate('/contact')} className="w-full bg-blue-1 text-black font-bold px-4 py-3 rounded-full flex items-center justify-center space-x-2">
            <span>Get A Quote</span>
            <span className="bg-black py-2 px-3 rounded-full">
              <MessageIcon className="text-blue-1" />
            </span>
          </button>

        </div>
      </div>
    </nav>
  );
}


