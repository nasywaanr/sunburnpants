import React, { useState, useEffect } from 'react';
import './App.css';
import LoginSunburnPants from "./LoginSunburnPants";

// Import local images
import sunweb from './assets/sunweb.png';
import logo from './assets/logo.png';
import LP2 from './assets/LP2.png';
import sunburnutama from './assets/sunburn-utama.png';
import landingpagesunburn from './assets/landing-page-sunburn.png';
import sunburnutama2 from './assets/sunburn-utama2.png';
import profile from './assets/profile.png';
import product1 from './assets/product1.png';
import product2 from './assets/product2.png';
import product3 from './assets/product3.png';
import Fullblack1 from './assets/Fullblack1.png';
import Fullblack2 from './assets/Fullblack2.png';
import Fullblack3 from './assets/Fullblack3.png';
import Fullblack4 from './assets/Fullblack4.png';



function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [currentProductIndex, setCurrentProductIndex] = useState(0);
  const [currentHeroIndex, setCurrentHeroIndex] = useState(0);
  const [email, setEmail] = useState('');
  const [view, setView] = useState('home');
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [selectedSize, setSelectedSize] = useState('');
  const [selectedImage, setSelectedImage] = useState(null);

  const heroImages = [
    {
      src: LP2,
      title: "New Collection   ",
      subtitle: "Premium Quality Pants"
    },
    {
      src: sunburnutama,
      title: "Style & Comfort",
      subtitle: "Designed for You"
    },
    {
      src: landingpagesunburn,
      title: "Quality Materials",
      subtitle: "Handcrafted Excellence"
    }
  ];

  const products = [
    {
      id: 1,
      name: "Sunburn Pants-Short Black S",
      price: "Rp 300.000,00",
      description: "Buatan tangan di kalibata Jakarta, Indonesia.Celana ini hadir dengan potongan super baggy, ukuran pinggang yang pas, serta panjang celana 60 - 65 cm. Menggunakan kain raffel jeans dengan denim seberat 13oz ringan namun tetap kuat.Dilengkapi detail design pocket Logo S Sunbrun.",
      images: [
        product1,
        product2,
        product3
      ],
      thumbnail: product1
    },
    {
      id: 2,
      name: "Sunburn BFS - Full black",
      price: "Rp 350.000,00",
      description: "Buatan tangan di kalibata Jakarta, Indonesia.Celana ini hadir dengan potongan super baggy, ukuran pinggang yang pas, serta panjang celana 60 - 65 cm. Menggunakan kain raffel jeans dengan denim seberat 13oz ringan namun tetap kuat.Dilengkapi detail design pocket Logo S Sunbrun.",
      images: [
        Fullblack1,
        Fullblack3,
        Fullblack4
      ],
      thumbnail: product2
    },
    {
      id: 3,
      name: "Sunburn BFS - Deep Blue Wash",
      price: "Rp 350.000,00",
      description: "Buatan tangan di kalibata Jakarta, Indonesia.Celana ini hadir dengan potongan super baggy, ukuran pinggang yang pas, serta panjang celana 60 - 65 cm. Menggunakan kain raffel jeans dengan denim seberat 13oz ringan namun tetap kuat.Dilengkapi detail design pocket Logo S Sunbrun ",
      images: [
        product1,
        product2,
        product3
      ],
      thumbnail: product3
    },

  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentHeroIndex((prev) => (prev + 1) % heroImages.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const nextHero = () => {
    setCurrentHeroIndex((prev) => (prev + 1) % heroImages.length);
  };

  const prevHero = () => {
    setCurrentHeroIndex((prev) => (prev - 1 + heroImages.length) % heroImages.length);
  };

  const nextProduct = () => {
    setCurrentProductIndex((prev) => (prev + 1) % products.length);
  };

  const prevProduct = () => {
    setCurrentProductIndex((prev) => (prev - 1 + products.length) % products.length);
  };

  const getVisibleProducts = () => {
    const visible = [];
    for (let i = 0; i < 3; i++) {
      const index = (currentProductIndex + i) % products.length;
      visible.push(products[index]);
    }
    return visible;
  };

  const handleProductClick = (product) => {
    setSelectedProduct(product);
    setSelectedImage(product.images[0]);
    setSelectedSize('');
    setView('detail');
    window.scrollTo(0, 0);
  };

  const handleBackToHome = () => {
    setView('home');
    setSelectedProduct(null);
    setSelectedImage(null);
  };

  const handleSubscribe = () => {
    if (email) {
      alert(`Email ${email} berhasil didaftarkan!`);
      setEmail('');
    }
  };

  const handleAddToCart = () => {
    if (!selectedSize) {
      alert("Mohon pilih size terlebih dahulu!");
      return;
    }
    alert(`Berhasil menambahkan ${selectedProduct.name} (Size: ${selectedSize}) ke Keranjang!`);
  };

  const handleBuyNow = () => {
    if (!selectedSize) {
      alert("Mohon pilih size terlebih dahulu!");
      return;
    }
    alert(`Melanjutkan ke pembayaran untuk ${selectedProduct.name}...`);
  };

  const renderHome = () => (
    <>
      <section className="hero-section" id="home">
        <div className="hero-slider">
          {heroImages.map((hero, index) => (
            <div 
              key={index}
              className={`hero-slide ${index === currentHeroIndex ? 'active' : ''}`}
            >
              <img src={hero.src} alt={hero.title} className="hero-image" />
              <div className="hero-overlay">
                <h2>{hero.title}</h2>
                <p>{hero.subtitle}</p>
              </div>
            </div>
          ))}
          
          <button className="hero-arrow hero-arrow-left" onClick={prevHero}>‹</button>
          <button className="hero-arrow hero-arrow-right" onClick={nextHero}>›</button>
          
          <div className="hero-dots">
            {heroImages.map((_, index) => (
              <span 
                key={index}
                className={`dot ${index === currentHeroIndex ? 'active' : ''}`}
                onClick={() => setCurrentHeroIndex(index)}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="products-section" id="products">
        <div className="container">
          <h2 className="section-title">New Products</h2>
          
          <div className="carousel">
            <button className="arrow arrow-left" onClick={prevProduct}>‹</button>

            <div className="products-grid">
              {getVisibleProducts().map((product) => (
                <div 
                  key={product.id} 
                  className="product-card" 
                  onClick={() => handleProductClick(product)}
                  style={{cursor: 'pointer'}}
                >
                  <div className="product-image">
                    <img src={product.thumbnail} alt={product.name} />
                  </div>
                  <h3>{product.name}</h3>
                  <p className="price">{product.price}</p>
                </div>
              ))}
            </div>

            <button className="arrow arrow-right" onClick={nextProduct}>›</button>
          </div>
        </div>
      </section>

      <section className="banner-section">
        <img 
          src={sunburnutama2}
          alt="Banner"
          className="banner-image"
        />
        <div className="banner-overlay">
          <h2>Quality & Style</h2>
          <p>Handcrafted with love</p>
        </div>
      </section>

      <section className="newsletter-section">
        <div className="container">
          <h3>Welcome to Sunburn</h3>
          <p>Subscribe untuk mendapatkan update produk terbaru</p>
          <div className="newsletter-form">
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <button onClick={handleSubscribe}>Subscribe</button>
          </div>
        </div>
      </section>
    </>
  );

  const renderProductDetail = () => {
    if (!selectedProduct) return null;

    const otherProducts = products.filter(p => p.id !== selectedProduct.id).slice(0, 3);

    return (
      <div className="product-detail-page">
        <div className="container detail-container">
          <button className="btn-back" onClick={handleBackToHome}>
            &larr; Back to Home
          </button>

          <div className="detail-wrapper">
            <div className="detail-gallery">
              <div className="main-img-wrapper">
                <img 
                  src={selectedImage || selectedProduct.images[0]} 
                  alt={selectedProduct.name} 
                  className="main-img" 
                />
              </div>
              
              <div className="thumbnails-row">
                {selectedProduct.images.map((img, index) => (
                  <img 
                    key={index}
                    src={img} 
                    alt={`View ${index + 1}`}
                    className={`thumb-img ${selectedImage === img ? 'active' : ''}`}
                    onClick={() => setSelectedImage(img)}
                  />
                ))}
              </div>
            </div>

            <div className="detail-info">
              <h1 className="detail-title">{selectedProduct.name}</h1>
              <p className="detail-price">{selectedProduct.price}</p>
              

              <div className="detail-description">
                <h3>Description</h3>
                <p>{selectedProduct.description}</p>
              </div>

              <div className="size-selector">
                <label>Select Size:</label>
                <select 
                  value={selectedSize} 
                  onChange={(e) => setSelectedSize(e.target.value)}
                  className="size-dropdown"
                >
                  <option value="" disabled>-- Choose Size --</option>
                  <option value="S">Small (S)</option>
                  <option value="M">Medium (M)</option>
                  <option value="L">Large (L)</option>
                  <option value="XL">Extra Large (XL)</option>
                </select>
              </div>

              <div className="detail-actions">
                <button className="btn-buy" onClick={handleBuyNow}>Buy Now</button>
                <button className="btn-cart" onClick={handleAddToCart}>Add To Cart</button>
              </div>

              <div className="size-chart">
                <h3>Size Chart (cm)</h3>
                <table>
                  <thead>
                    <tr>
                      <th>Size</th>
                      <th>Waist</th>
                      <th>Length</th>
                      <th>Thigh</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr><td>S</td><td>76</td><td>98</td><td>58</td></tr>
                    <tr><td>M</td><td>80</td><td>100</td><td>60</td></tr>
                    <tr><td>L</td><td>84</td><td>102</td><td>62</td></tr>
                    <tr><td>XL</td><td>88</td><td>104</td><td>64</td></tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          <div className="related-products">
            <h2> Core Collection</h2>
            <div className="products-grid">
              {otherProducts.map((product) => (
                <div 
                  key={product.id} 
                  className="product-card"
                  onClick={() => handleProductClick(product)}
                >
                  <div className="product-image">
                    <img src={product.thumbnail} alt={product.name} />
                  </div>
                  <h3>{product.name}</h3>
                  <p className="price">{product.price}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="app">
      <header className="header">
        <div className="header-content">
          <button 
            className="hamburger" 
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Menu"
          >
            <span></span>
            <span></span>
            <span></span>
          </button>

          <h1 className="logo" onClick={handleBackToHome} style={{cursor:'pointer'}}>
  Sunburn Pants
</h1>

          <div className="profile">
            <img 
              src={profile} 
              alt="Profile" 
            />
          </div>
        </div>

        {isMenuOpen && (
          <nav className="dropdown-menu">
            <a href="#home" onClick={() => {handleBackToHome(); setIsMenuOpen(false);}}>Home</a>
            <a href="#products" onClick={() => {handleBackToHome(); setIsMenuOpen(false);}}>Products</a>
            <a href="#about" onClick={() => setIsMenuOpen(false)}>About</a>
          </nav>
        )}
      </header>

      <main>
        {view === 'home' ? renderHome() : renderProductDetail()}
      </main>

      <footer className="footer">
       <div className="container">
          <div className="footer-content">
            <div className="footer-col">
              <h4>Sunburn Pants</h4>
              <p>Premium quality pants for your style</p>
            </div>
            <div className="footer-col">
              <h4>Quick Links</h4>
              <a href="#" onClick={handleBackToHome}>Home</a>
              <a href="#" onClick={handleBackToHome}>Products</a>
              <a href="#">About</a>
            </div>
            <div className="footer-col">
              <h4>Contact</h4>
              <p>Email: info@sunburn.com</p>
              <p>Phone: +62 888888888</p>
            </div>
            <div className="footer-col">
              <h4>Follow Us</h4>
              <div className="social-links">
                <a 
  href="https://www.instagram.com/sunburnpants.co?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==" 
  target="_blank" 
  rel="noopener noreferrer"
>
  Instagram
</a>

                <a 
  href="https://www.tiktok.com/@sunburnpants.co?_r=1&_t=ZS-923Gk7vvf8O" 
  target="_blank" 
  rel="noopener noreferrer"
>
  TikTok
</a>
              </div>
            </div>
          </div>
          <div className="footer-bottom">
            <p>&copy; 2025 Sunburn Pants</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;