import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import logo from "../assets/logos.png";
import photo1 from "../assets/photo1.jpg"
import './Accueil.css'
function Services() {
  

  // Back to top button affichage
  useEffect(() => {
    const handleScroll = () => {
      const btn = document.getElementById("backToTop");
      if (window.scrollY > 200) btn.style.display = "block";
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
<br/><br/><br/><br/>
      {/* Header */}
      <header className="py-5 mt-5 text-center bg-dark text-white">
        <div className="container">
          <h1 className="animate__animated animate__pulse animate__infinite">
            <i className="bi bi-arrow-right me-2"></i>
            <b className="text-white">Ceci est fait pour</b> vous.
          </h1>
          <p className="lead animate__animated animate__bounce">
            ...Nous vous offrons l&apos;opportunité de voir nos produits en ligne grâce à notre site web...
          </p>
        </div>
      </header>

      {/* Services Section */}
      <section id="services" className="services py-5">
        <div className="container  text-black bg-white">
          <div className="row">
            {[
              {
                icon: "bi-tools",
                title: "Réparation",
                desc: "Nous offrons des services de réparation pour vos équipements de radiotélécommunication.",
                delay: "",
              },
              {
                icon: "bi-broadcast",
                title: "Installation",
                desc: "Installation professionnelle d'équipements FM et TV pour vos besoins.",
                delay: "animate__delay-1s",
              },
              {
                icon: "bi-gear-fill",
                title: "Maintenance",
                desc: "Maintenance régulière pour garantir la performance optimale de vos équipements.",
                delay: "animate__delay-2s",
              },
            ].map(({ icon, title, desc, delay }) => (
              <div
                key={title}
                className={`col-md-4  text-center animate__animated animate__zoomIn ${delay}`}
              >
                <i className={`bi ${icon} text mb-3`} style={{ fontSize: "3rem" }}></i>
                <h4 className="text-black animate__animated animate__pulse animate__infinite">
                  {title}
                </h4>
                <p>{desc}</p>
              </div>
            ))}
          </div>

          <div class="row mt-5">
          <div class="col-md-4 animate__animated animate__fadeInUp">
            <img src={photo1} alt="Service 1" class="img-fluid rounded shadow" />
          </div>
          <div class="col-md-4 animate__animated animate__fadeInUp animate__delay-1s">
            <img src={photo1} alt="Service 2" class="img-fluid rounded shadow" />
          </div>
          <div class="col-md-4 animate__animated animate__fadeInUp animate__delay-2s">
            <img src={photo1} alt="Service 3" class="img-fluid rounded shadow" />
          </div>
        </div>
      </div>
        
      </section>

      {/* Footer */}
      <footer
        className=" py-3 mt-5 border-top text-center 
          bg-dark text-white" 
        
      >
        <div className="container text-white">© 2025 ATR. Tous droits réservés.</div>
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

export default Services;
