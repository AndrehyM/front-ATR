import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { QRCodeCanvas } from "qrcode.react"; // Import nommé corrigé
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import 'bootstrap-icons/font/bootstrap-icons.min.css';
import 'animate.css/animate.min.css';
import "./Accueil.css";
import logo from "../assets/logos.png";
import photo1 from "../assets/fond1.jpg";
import photo2 from "../assets/photo21.jpg";
import photo3 from "../assets/photo22.jpg";
function Accueil() {
 
  const [showBackToTop, setShowBackToTop] = useState(false);


  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 200);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className='darkmode ' style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      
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

      {/* Main accueil */}
      <main style={{ flexGrow: 1, paddingTop: '120px' }}>
        
      

       

        {/* Header cover */}
        <header className="cover bg-dark py-5">
          <div className="container px-4 px-lg-5 my-5">
            <div className="text-center text-white">
              <h1 className="animate__animated animate__pulse animate__infinite display-4 fw-bolder">
                <i className="bi-cart-fill me-1"></i> Bienvenue chez <b className="point">ATR</b>.
              </h1>
              <p className="animate__animated animate__bounce lead fw-normal text-white-50 mb-0">
                Anosy TV et Radiocommunications - ATR SARLU <br />
                De Antananarivo - Madagascar <br />
                Société Agréée par l'Etat de Madagascar pour :<br />
                Achat, Vente, Maintenance, SAV des équipements Broadcast et accessoires dans le territoire de la République de Madagascar <br />
                Réalisation des Stations de diffusion et d'émission Radio FM et TV UHF/VHF.
              </p>
            </div>
          </div>
        </header>

        {/* À propos */}
        <section id="apropos" className=" about-content">
          <div className="container">
            <div className="row align-items-center">
              <div className="col-lg-6 mb-4 mb-lg-0 animate__animated animate__fadeInLeft">
                <img
                  src= {photo1}
                  alt="About Us"
                  className="img-fluid rounded shadow"
                />
              </div>

              <div className="col-lg-6 animate__animated animate__fadeInRight">
                <h2 className="section-title text-start about-header">À propos de nous</h2>
                <p className="lead">
                  Nous sommes une entreprise spécialisée dans la vente et la réparation
                  d'équipements de radiocommunication. Basée à Fort-Dauphin, nous
                  offrons des solutions adaptées à vos besoins.
                </p>
                <ul className="list-unstyled">
                  <li className="text-start">
                    <i className="bi bi-check-circle-fill me-2"></i>
                    Vente d'équipements FM et TV.
                  </li>
                  <li className="text-start">
                    <i className="bi bi-check-circle-fill me-2"></i>
                    Réparation et maintenance.
                  </li>
                  <li className="text-start">
                    <i className="bi bi-check-circle-fill me-2"></i>
                    Fourniture de pièces de rechange.
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Historique */}
        <section id="equipes" className="about-content">
          <div className="container ">
            <h2 className="section-title text-center about-header animate__animated animate__fadeInRight">Historiques de notre entreprise</h2>
            <br/><br/>
            <div className="row">
              <div className="col-md-3 text-center animate__animated animate__zoomIn">
                <i className="bi bi-calendar text mb-3" style={{ fontSize: '3rem' }}></i>
                <h4 className="animate__animated animate__pulse animate__infinite text-black">elle a  été créée quand?</h4>
                <p>
                  ATR a été créée le janvier 2010 pour répondre aux besoins croissants des clients nationaux et internationaux.
                  Depuis sa création, l'entreprise s'engage à fournir des solutions innovantes et adaptées.
                </p>
              </div>
              <div className="col-md-3 text-center animate__animated animate__zoomIn animate__delay-1s">
                <i className="bi bi-geo-alt text mb-3" style={{ fontSize: '3rem' }}></i>
                <h4 className="animate__animated animate__pulse animate__infinite text-black">dans quel Lieu?</h4>
                <p>
                  ATR est basée à Fort-Dauphin, Madagascar. Nous offrons des installations professionnelles
                  d'équipements FM et TV pour répondre aux besoins de nos clients dans toute la région.
                </p>
              </div>
              <div className="col-md-3 text-center animate__animated animate__zoomIn animate__delay-2s">
                <i className="bi bi-person-check text mb-3" style={{ fontSize: '3rem' }}></i>
                <h4 className="animate__animated animate__pulse animate__infinite text-black">Les responsables?</h4>
                <p>
                  Notre équipe est composée de professionnels qualifiés et expérimentés, dédiés à garantir
                  la performance optimale de vos équipements grâce à une maintenance régulière et des solutions sur mesure.
                </p>
              </div>
              <div className="col-md-3 text-center animate__animated animate__zoomIn animate__delay-2s">
                <i className="bi bi-bullseye text mb-3" style={{ fontSize: '3rem' }}></i>
                <h4 className="animate__animated animate__pulse animate__infinite text-black">Pour quel but?</h4>
                <p>
                  L'objectif principal d'ATR est de fournir des services de qualité supérieure,
                  en assurant la maintenance régulière et en garantissant la performance optimale des équipements de nos clients.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Équipe */}
        <section id="team" className="about-content bg-white">
          <div className="container-fluid bg-light">
          <br/><br/>
            <h2 className="section-title text-center about-header animate__animated animate__fadeInRight">Notre Équipe</h2>
            <br/><br/>
            <div id="teamCarousel" className="carousel slide animate__animated animate__fadeInRight" data-bs-ride="carousel">
              <div className="carousel-inner">

                <div className="carousel-item active text-center">
                  <img
                    src={photo1}
                    alt="Membre 1"
                    className="img-fluid rounded-circle mb-3"
                    style={{ width: 150, height: 150 }}
                  />
                  <h4 className="text">Bruno Josvah</h4>
                  <p className="text-muted">***Fondateur & PDG***</p>
                  <Link to={'tel:+261 38 67 201 46'} className="btn btn-success"  id="btn1">
                  <i className="bi bi-telephone" ></i> Contactez
                 </Link>
                </div>

                <div className="carousel-item text-center">
                  <img
                    src={photo3}
                    alt="Membre 2"
                    className="img-fluid rounded-circle mb-3"
                    style={{ width: 150, height: 150 }}
                  />
                  <h4 className="text">Ignace RAZANAJATOVO</h4>
                  <p className="text-muted">***Responsable commercial***</p>
                  <Link to={'tel:+261 38 67 201 46'} className="btn btn-success"  id="btn1">
                  <i className="bi bi-telephone" ></i> Contactez
                 </Link>
                </div>

                <div className="carousel-item text-center">
                  <img
                    src={photo2}
                    alt="Membre 3"
                    className="img-fluid rounded-circle mb-3"
                    style={{ width: 150, height: 150 }}
                  />
                  <h4 className="text">Patrick Randria</h4>
                  <p className="text-muted">***Responsable Technique***</p>
                  <Link to={'tel:+261 38 67 201 46'} className="btn btn-success"  id="btn1">
                  <i className="bi bi-telephone" ></i> Contactez
                  </Link>
                </div>
              </div>

              <button className="carousel-control-prev " type="button" data-bs-target="#teamCarousel" data-bs-slide="prev">
                <span className="carousel-control-prev-icon" aria-hidden="true"></span>
                <span className="visually-hidden">Précédent</span>
              </button>
              <button className="carousel-control-next" type="button" data-bs-target="#teamCarousel" data-bs-slide="next">
                <span className="carousel-control-next-icon" aria-hidden="true" ></span>
                <span className="visually-hidden">Suivant</span>
              </button>
              <br/><br/><br/><br/><br/><br/><br/><br/>
            </div>
          </div>
        </section>

        {/* Partenaires */}
        <section id="partenaires" className="about-content bg-light py-5">
          <div className="container">
            <h2 className="section-title text-center about-header">Nos Partenaires</h2>
            <br/><br/>
            <p className="text-center mb-4">Voici quelques entreprises qui ont collaboré avec ATR :</p>
            <div className="row justify-content-center">

              <div className="col-md-3 col-sm-6 text-center mb-4">
                <img
                  src="/assets/images/fond1.jpg"
                  alt="Partenaire 1"
                  className="img-fluid"
                  style={{ maxHeight: 100 }}
                />
                <p className="mt-2">Radio Rofia Fianarantsoa</p>
              </div>

              <div className="col-md-3 col-sm-6 text-center mb-4">
                <img
                  src="/assets/images/fond1.jpg"
                  alt="Partenaire 2"
                  className="img-fluid"
                  style={{ maxHeight: 100 }}
                />
                <p className="mt-2">Radio vaovao Mahasoa</p>
              </div>

              <div className="col-md-3 col-sm-6 text-center mb-4">
                <img
                  src="/assets/images/fond1.jpg"
                  alt="Partenaire 3"
                  className="img-fluid"
                  style={{ maxHeight: 100 }}
                />
                <p className="mt-2">Jerry Marcoss</p>
              </div>

              <div className="col-md-3 col-sm-6 text-center mb-4">
                <img
                  src="/assets/images/fond1.jpg"
                  alt="Partenaire 4"
                  className="img-fluid"
                  style={{ maxHeight: 100 }}
                />
                <p className="mt-2">Radio Soleil toliara</p>
              </div>
            </div>
          </div>
        </section>

        {/* Section Contact remplacée par QR code */}
        <section className="container mt-5 mb-5 text-center">
          <h1 className="animate__animated animate__fadeInDown">Contactez Le Directeur de l'entreprise</h1>
          <br/><br/>
          <p className="animate__animated animate__fadeInUp mb-4">
            Scannez le QR code ci-dessous pour envoyer un email directement :
          </p>
          <div
            style={{
              display: "inline-block",
              padding: "25px",
              backgroundColor: "white",
              borderRadius: "10px",
              boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
            }}
          >
            <QRCodeCanvas
              value="mailto:fmanosy@hotmail.com?subject=Contact%20via%20site%20web"
              size={200}
              fgColor="black"
              bgColor="#ffffff"
              level="H"
              includeMargin={true}
            />
          </div>
          <p className="mt-3" style={{ fontSize: "1.1rem", color: "#212529" }}>
            Ou cliquez ici pour envoyer un email directement :{" "}
            <Link
              to={"mailto:fmanosy@hotmail.com"}
              style={{ color: "#0d6efd", textDecoration: "underline" }}
            >
              fmanosy@hotmail.com
            </Link>
          </p>
        </section>
      </main>

      {showBackToTop && (
        <button
          id="backToTop"
          className="btn btn-secondary"
          style={{
            position: "fixed",
            bottom: 20,
            right: 20,
            borderRadius: "50%",
            width: 50,
            height: 50,
            fontSize: 20,
            textAlign: "center",
            lineHeight: "45px",
            boxShadow: "0 4px 6px rgba(0,0,0,0.1)",
            zIndex: 1000,
          }}
          onClick={scrollToTop}
          aria-label="Retour en haut"
        >
          <i className="bi bi-arrow-up"></i>
        </button>
      )}

      <footer className="bg-dark text-white py-4 mt-auto">
        <div className="container text-center">
          <p className="mb-0">
            &copy; {new Date().getFullYear()} ATR SARLU - Tous droits réservés.
          </p>
          
        </div>
      </footer>
    </div>
  );
}

export default Accueil;
