import './Footer.scss';

const footerMenu = [
  { title: "Home", path: "/" },
  { title: "Pricing", path: "/pricing" },
  { title: "Products", path: "/products" },
  { title: "About Us", path: "/about" },
  { title: "Careers", path: "/careers" },
  { title: "Community", path: "/community" },
  { title: "Privacy Policy", path: "/privacy-policy" }
];
const socialIcons = [
  { name: "facebook", src: "icon-facebook.svg" },
  { name: "instagram", src: "icon-instagram.svg" },
  { name: "pinterest", src: "icon-pinterest.svg" },
  { name: "twitter", src: "icon-twitter.svg" },
  { name: "youtube", src: "icon-youtube.svg" }
];
const Footer = () => {
    return (
        <footer>
            <div className="footer-top">
                <div className="footer-top__content container">
                    <p>Simplify how your team works today.</p>
                    <div className="get-started">
                        <a href="">Get Started</a>
                    </div>
                </div>
            </div>
            <div className="footer-bottom">
                <div className="footer-content container">
                    <div className="footer-content__left">
                        <div className="wrapper">
                            <img src="/images/logo.svg" alt="Brand logo" className="original" />
                            <img src="/images/logo.svg" alt="Brand logo filtered" className="filtered" />
                        </div>
                        <ul>
                            {
                                socialIcons.map(icon => (
                                    <li>
                                        <a href="#">
                                            <img src={`/images/${icon.src}`} alt={icon.name} />
                                        </a>
                                    </li>
                                ))
                            }
                        </ul>
                    </div>
                    <div className="footer-content__menus">
                        <ul className="footer-content__menu">
                            {
                                footerMenu.slice(0, 4).map(menuItem => (
                                    <li>
                                        <a href={menuItem.path}>{menuItem.title}</a>
                                    </li>
                                ))
                            }
                        </ul>
                        <ul className="footer-content__menu">
                            {
                                footerMenu.slice(4, 7).map(menuItem => (
                                    <li>
                                        <a href={menuItem.path}>{menuItem.title}</a>
                                    </li>
                                ))
                            }
                        </ul>
                    </div>
                    <div className="footer-content__form">
                        <form action="">
                            <input type="email" placeholder='enter a email'/>
                            <button type='submit'>Go</button>
                        </form>
                    </div>
                    <p className="rights">Copyright 2020. All Right Reserved</p>
                </div>
            </div>
        </footer>
    )
}

export default Footer