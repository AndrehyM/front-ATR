import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import logo from "../assets/logos.png";
import "./Accueil.css";
function Contact() {
 

  // Back to top button affichage
  useEffect(() => {
    const handleScroll = () => {
      const btn = document.getElementById("backToTop");
      if (window.scrollY > 100) btn.style.display = "block";
      else btn.style.display = "none";
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

 

  return (
    <div className= " text-black" style={{ minHeight: "100vh" }}>
     
     <nav className="navbar navbar-expand-lg navbar-light bg-light align-items-center fixed-top">
        <div className="container animate__animated animate__fadeInDown">
          <Link className="navbar-brand" to="/">
            <img src={logo} className="img-fluid" height={100} width={100} alt="Logo" />
          </Link>

          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarSupportedContent"
            aria-controls="navbarSupportedContent"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="collapse navbar-collapse" id="navbarSupportedContent">
            <ul className="navbar-nav mx-auto">
              <li className="nav-item">
                <Link className="nav-link active" to="/">
                  Qui sommes nous ?
                </Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link active " to="/services">
                  Nos services
                </Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link active" to="/produits">
                  Nos produits
                </Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link active" to="/contact">
                  Contactez-nous
                </Link>
              </li>
            </ul>
            <form className="d-flex me-3">
              <Link className="btn btn-success" to="/login" id="btn1">
                Connexion
              </Link>
            </form>
            
          </div>
        </div>
      </nav>
      <br/><br/><br/><br/><br/><br/><br/><br/><br/><br/><br/>
      {/* Main Contact Content */}
      <main className="container mt-5 pt-5">
        <h1 className="text-center animate__animated animate__fadeInDown">Contactez-nous</h1>
        <p className="text-center animate__animated animate__fadeInUp">
          Vous pouvez nous joindre via les moyens suivants :
        </p>
        <br/><br/>

        <div className="row mt-4 justify-content-center">
          {[
            {
              href: "tel:+261340165412",
              icon: "bi-telephone-fill",
              title: "Téléphone",
              desc: "+261 34 01 654 12",
              delay: "",
              isLink: true,
            },
            {
              href: "mailto:fmanosy@hotmail.com",
              icon: "bi-envelope-fill",
              title: "Email",
              desc: "fmanosy@hotmail.com",
              delay: "animate__delay-1s",
              isLink: true,
            },
            {
              icon: "bi-geo-alt-fill",
              title: "Adresse",
              desc: "LOT II B 58 TER 2e etage, Mahalavolona Andoharanofotsy",
              delay: "animate__delay-2s",
              isLink: false,
            },
            {
              href: "https://www.linkedin.com/in/bruno-r-10718341",
              icon: "bi-linkedin",
              title: "LinkedIn",
              desc: "Bruno R",
              delay: "animate__delay-3s",
              isLink: true,
            },
            {
              href: "https://wa.me/+393406938771",
              icon: "bi-whatsapp",
              title: "WhatsApp",
              desc: "+39 340 693 87 71",
              delay: "animate__delay-4s",
              isLink: true,
            },
            {
              href: "https://www.facebook.com/brunojosvahr",
              icon: "bi-facebook",
              title: "Facebook",
              desc: "Bruno Josvah Randrianantenaina",
              delay: "animate__delay-5s",
              isLink: true,
            },
          ].map(({ href, icon, title, desc, delay, isLink }) => (
            <div
              key={title}
              className={`col-md-4 text-center mb-4 animate__animated animate__zoomIn ${delay}`}
            >
              {isLink ? (
                <a href={href} target="_blank" rel="noreferrer" style={{ textDecoration: "none", color: "inherit" }}>
                  <i className={`bi ${icon}`} style={{ fontSize: "3rem", color: "rgba(44, 9, 9, 0.562) " }}></i>
                  <h5 className="mt-2">{title}</h5>
                  <p>{desc}</p>
                </a>
              ) : (
                <>
                  <i className={`bi ${icon}`} style={{ fontSize: "3rem", color: "rgba(44, 9, 9, 0.562) " }}></i>
                  <h5 className="mt-2">{title}</h5>
                  <p>{desc}</p>
                </>
              )}
            </div>
          ))}
        </div>
      </main>

      {/* Footer */}
      <footer
        className="bg-light py-3 mt-5 border-top text-center 
           bg-secondary text-white" 
        
      >
        <div className="container text-muted">© 2025 ATR. Tous droits réservés.</div>
      </footer>

      {/* Back to top button */}
      <button
        id="backToTop"
        className="btn btn-secondary"
        style={{
          display: "none",
          position: "fixed",
          bottom: 20,
          right: 20,
          borderRadius: "50%",
          width: 50,
          height: 50,
          zIndex: 1000,
        }}
        onClick={scrollToTop}
        aria-label="Retour en haut"
      >
        <i className="bi bi-arrow-up"></i>
      </button>
    </div>
  );
}

export default Contact;
