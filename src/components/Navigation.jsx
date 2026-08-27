import { useState } from "react";

const Navigation = ({ cartCount }) => {
    const [menuOpen, setMenuOpen] = useState(false);
    const closeMenu = () => setMenuOpen(false);
    return (
        <header className="site-header">
            <nav className="container navbar" aria-label="Primary navigation">
                <a className="logo" href="#home" onClick={closeMenu}><img src="/images/brand.png.png" alt="Stepwell home" /></a>
                <button className="menu-toggle" type="button" aria-expanded={menuOpen} aria-controls="main-menu" onClick={() => setMenuOpen(!menuOpen)}><span /><span /><span /><b className="sr-only">Toggle menu</b></button>
                <div className={`nav-panel ${menuOpen ? "is-open" : ""}`} id="main-menu">
                    <ul className="nav-links"><li><a href="#home" onClick={closeMenu}>Home</a></li><li><a href="#shop" onClick={closeMenu}>Shop</a></li><li><a href="#categories" onClick={closeMenu}>Categories</a></li><li><a href="#about" onClick={closeMenu}>About</a></li><li><a href="#contact" onClick={closeMenu}>Contact</a></li></ul>
                    <div className="nav-actions"><a className="login-link" href="#contact" onClick={closeMenu}>Login</a><a className="cart-link" href="#shop" onClick={closeMenu} aria-label={`Shopping cart with ${cartCount} items`}>Bag <span>{cartCount}</span></a></div>
                </div>
            </nav>
        </header>
    );
};
export default Navigation;