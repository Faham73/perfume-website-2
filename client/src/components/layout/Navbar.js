import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { useCart } from '../../contexts/CartContext';
import { FaShoppingCart, FaUser, FaSearch, FaBars, FaTimes } from 'react-icons/fa';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const { isAuthenticated, user, logout } = useAuth();
  const { itemCount } = useCart();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/products?search=${encodeURIComponent(searchQuery.trim())}`);
      setSearchQuery('');
      setIsMenuOpen(false);
    }
  };

  return (
    <nav className="navbar" style={styles.navbar}>
      <div className="container">
        <div className="navbar-brand">
          <Link to="/" style={styles.brand}>
            <h1>Luxury Perfumes</h1>
          </Link>
        </div>

        <div className="navbar-menu" style={styles.menu}>
          <form onSubmit={handleSearch} style={styles.searchForm}>
            <input
              type="text"
              placeholder="Search perfumes..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={styles.searchInput}
            />
            <button type="submit" style={styles.searchButton}>
              <FaSearch />
            </button>
          </form>

          <div className="navbar-links" style={styles.links}>
            <Link to="/products" style={styles.link}>Products</Link>
            <Link to="/cart" style={styles.cartLink}>
              <FaShoppingCart />
              {itemCount > 0 && (
                <span style={styles.cartBadge}>{itemCount}</span>
              )}
            </Link>
            
            {isAuthenticated ? (
              <div className="user-menu" style={styles.userMenu}>
                <span style={styles.userName}>Hello, {user?.name}</span>
                {user?.role === 'admin' && (
                  <>
                    <Link to="/admin" style={styles.adminLink}>Admin</Link>
                    <Link to="/admin/profile" style={styles.adminLink}>Admin Profile</Link>
                    <Link to="/admin/all-orders" style={styles.adminLink}>All Orders</Link>
                  </>
                )}
                <Link to="/profile" style={styles.link}>Profile</Link>
                <Link to="/orders" style={styles.link}>Orders</Link>
                <button onClick={handleLogout} style={styles.logoutBtn}>
                  Logout
                </button>
              </div>
            ) : (
              <div className="auth-links">
                <Link to="/login" style={styles.link}>Login</Link>
                <Link to="/register" style={styles.link}>Register</Link>
              </div>
            )}
          </div>
        </div>

        <button
          className="mobile-menu-btn"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          style={styles.mobileBtn}
        >
          {isMenuOpen ? <FaTimes /> : <FaBars />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="mobile-menu" style={styles.mobileMenu}>
          <form onSubmit={handleSearch} style={styles.mobileSearchForm}>
            <input
              type="text"
              placeholder="Search perfumes..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={styles.mobileSearchInput}
            />
            <button type="submit" style={styles.mobileSearchButton}>
              <FaSearch />
            </button>
          </form>
          
          <Link to="/products" style={styles.mobileLink} onClick={() => setIsMenuOpen(false)}>
            Products
          </Link>
          
          <Link to="/cart" style={styles.mobileLink} onClick={() => setIsMenuOpen(false)}>
            Cart ({itemCount})
          </Link>
          
          {isAuthenticated ? (
            <>
              {user?.role === 'admin' && (
                <>
                  <Link to="/admin" style={styles.mobileLink} onClick={() => setIsMenuOpen(false)}>
                    Admin Panel
                  </Link>
                  <Link to="/admin/profile" style={styles.mobileLink} onClick={() => setIsMenuOpen(false)}>
                    Admin Profile
                  </Link>
                  <Link to="/admin/all-orders" style={styles.mobileLink} onClick={() => setIsMenuOpen(false)}>
                    All Orders
                  </Link>
                </>
              )}
              <Link to="/profile" style={styles.mobileLink} onClick={() => setIsMenuOpen(false)}>
                Profile
              </Link>
              <Link to="/orders" style={styles.mobileLink} onClick={() => setIsMenuOpen(false)}>
                Orders
              </Link>
              <button onClick={handleLogout} style={styles.mobileLogoutBtn}>
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" style={styles.mobileLink} onClick={() => setIsMenuOpen(false)}>
                Login
              </Link>
              <Link to="/register" style={styles.mobileLink} onClick={() => setIsMenuOpen(false)}>
                Register
              </Link>
            </>
          )}
        </div>
      )}
    </nav>
  );
};

const styles = {
  navbar: {
    backgroundColor: '#2c3e50',
    padding: '1rem 0',
    position: 'sticky',
    top: 0,
    zIndex: 1000,
    boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
  },
  brand: {
    textDecoration: 'none',
    color: '#ecf0f1'
  },
  menu: {
    display: 'flex',
    alignItems: 'center',
    gap: '2rem'
  },
  searchForm: {
    display: 'flex',
    alignItems: 'center',
    flex: 1,
    maxWidth: '400px'
  },
  searchInput: {
    flex: 1,
    padding: '0.5rem 1rem',
    border: 'none',
    borderRadius: '25px 0 0 25px',
    fontSize: '1rem'
  },
  searchButton: {
    padding: '0.5rem 1rem',
    border: 'none',
    backgroundColor: '#3498db',
    color: 'white',
    borderRadius: '0 25px 25px 0',
    cursor: 'pointer'
  },
  links: {
    display: 'flex',
    alignItems: 'center',
    gap: '1.5rem'
  },
  link: {
    textDecoration: 'none',
    color: '#ecf0f1',
    fontWeight: '500',
    transition: 'color 0.3s ease'
  },
  cartLink: {
    position: 'relative',
    textDecoration: 'none',
    color: '#ecf0f1',
    fontSize: '1.2rem'
  },
  cartBadge: {
    position: 'absolute',
    top: '-8px',
    right: '-8px',
    backgroundColor: '#e74c3c',
    color: 'white',
    borderRadius: '50%',
    width: '20px',
    height: '20px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '0.8rem'
  },
  userMenu: {
    display: 'flex',
    alignItems: 'center',
    gap: '1rem'
  },
  userName: {
    color: '#ecf0f1',
    fontWeight: '500'
  },
  adminLink: {
    textDecoration: 'none',
    color: '#f39c12',
    fontWeight: '600'
  },
  logoutBtn: {
    backgroundColor: '#e74c3c',
    color: 'white',
    border: 'none',
    padding: '0.5rem 1rem',
    borderRadius: '5px',
    cursor: 'pointer'
  },
  mobileBtn: {
    display: 'none',
    backgroundColor: 'transparent',
    border: 'none',
    color: '#ecf0f1',
    fontSize: '1.5rem',
    cursor: 'pointer'
  },
  mobileMenu: {
    display: 'none',
    backgroundColor: '#34495e',
    padding: '1rem',
    borderTop: '1px solid #2c3e50'
  },
  mobileSearchForm: {
    display: 'flex',
    marginBottom: '1rem'
  },
  mobileSearchInput: {
    flex: 1,
    padding: '0.5rem 1rem',
    border: 'none',
    borderRadius: '5px 0 0 5px'
  },
  mobileSearchButton: {
    padding: '0.5rem 1rem',
    border: 'none',
    backgroundColor: '#3498db',
    color: 'white',
    borderRadius: '0 5px 5px 0'
  },
  mobileLink: {
    display: 'block',
    textDecoration: 'none',
    color: '#ecf0f1',
    padding: '0.5rem 0',
    borderBottom: '1px solid #2c3e50'
  },
  mobileLogoutBtn: {
    width: '100%',
    backgroundColor: '#e74c3c',
    color: 'white',
    border: 'none',
    padding: '0.5rem',
    borderRadius: '5px',
    marginTop: '0.5rem',
    cursor: 'pointer'
  }
};

export default Navbar;
