import { useState } from 'react';
import './Navbar.scss';

const navMenu = [
  { title: "Pricing", path: "/pricing" },
  { title: "Product", path: "/product" },
  { title: "About Us", path: "/about" },
  { title: "Careers", path: "/careers" },
  { title: "Community", path: "/community" },
];

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    
    return (
        <nav className='container'>
            <h1 className="nav-logo">
                <a href="#">
                    <img src="/images/logo.svg" alt="Brand logo" />
                </a>
            </h1>
            <div className={`hamburger-menu ${isOpen ? "fixed" : ""}`} onClick={() => setIsOpen(!isOpen)}>
                <img src={`/images/${isOpen ? "icon-close" : "icon-hamburger"}.svg`} alt={isOpen ? "Close menu" : "Open menu"} />
            </div>
            <div className={`nav-menu ${isOpen ? "show" : ""}`}>
                <ul className="nav-menu-list">
                    {
                        navMenu.map(item => (
                            <li className='nav-menu-item' key={item.title}>
                                <a href={item.path}>{item.title}</a>
                            </li>
                        ))
                    }
                </ul>
            </div>
            <div className="get-started">
                <a href="#">Get Started</a>
            </div>
        </nav>
    )
}

export default Navbar