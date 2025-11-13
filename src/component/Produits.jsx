import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import Swal from "sweetalert2";
import logo from "../assets/logos.png";
import "animate.css";
import './prod.css'
import "./Accueil.css"

const ITEMS_PER_PAGE = 6;

function Produits() {
  
  const [produits, setProduits] = useState([]);
  const [filteredProduits, setFilteredProduits] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  // Charger tous les produits
  const fetchProduits = async () => {
    try {
      const res = await axios.get("http://localhost:8080/api/produits");
      setProduits(res.data);
      setFilteredProduits(res.data);
      setCurrentPage(1);
    } catch {
      Swal.fire("Erreur", "Impossible de charger les produits", "error");
    }
  };

  useEffect(() => {
    fetchProduits();
  }, []);

  // Filtrer produits selon searchTerm (nom & description)
  useEffect(() => {
    const term = searchTerm.toLowerCase();
    const filtered = produits.filter(
      (p) =>
        p.nom.toLowerCase().includes(term) ||
        (p.description && p.description.toLowerCase().includes(term))
    );
    setFilteredProduits(filtered);
    setCurrentPage(1);
  }, [searchTerm, produits]);

  // Pagination calculs
  const totalPages = Math.ceil(filteredProduits.length / ITEMS_PER_PAGE);
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const currentItems = filteredProduits.slice(startIndex, startIndex + ITEMS_PER_PAGE);

  // Gestion changement page
  const goToPage = (page) => {
    if (page >= 1 && page <= totalPages) setCurrentPage(page);
  };

 

  // Back to top button handling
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
    <br/><br/><br/><br/>
      {/* Header */}
      <header className="py-5 mt-5 text-center bg-dark text-white animate__animated animate__fadeIn">
        <div className="container ">
          <h1 className="animate__animated animate__pulse animate__infinite display-4 fw-bolder">
            <i className="bi bi-cart-fill me-2 "></i>Produits disponibles chez <b>ATR</b>
          </h1>
          <p className="lead">
            ...Nous vous offrons l&apos;opportunité de voir nos produits en ligne grâce à notre site web...
          </p>
        </div>
      </header>

      {/* Main contenu */}
      <main className="container py-4">
        <h2 className="mb-4 text-center animate__animated animate__fadeInDown">Nos Produits</h2>

        {/* Barre de recherche */}
        <div className="row justify-content-center mb-4 animate__animated animate__fadeInDown">
          <div className="col-md-6">
            <input
              type="text"
              className="form-control"
              placeholder="Rechercher par nom ou description..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>

        {/* Liste des produits */}
        <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 row-cols-xl-4 g-4">
          {currentItems.length === 0 ? (
            <p className="text-center animate__animated animate__fadeIn">Aucun produit trouvé.</p>
          ) : (
            currentItems.map((prod, index) => (
              <div
                key={prod.id}
                className={`col animate__animated animate__fadeInUp animate__delay-${index % 5}s`}
              >
                <div className="card h-100 shadow bg-dark text-white">
                  <img
                    src={
                      prod.imageUrl && prod.imageUrl.startsWith("http")
                        ? prod.imageUrl
                        : prod.imageUrl
                        ? "http://localhost:8080" + prod.imageUrl
                        : "https://via.placeholder.com/300x200?text=Pas+d'image"
                    }
                    className="card-img-top "
                    alt={prod.nom}
                    style={{ objectFit: "cover", height: "200px" }}
                  />
                  <div className="card-body d-flex flex-column">
                    <h5 className="card-title text-center">{prod.nom}</h5>
                    <div className="mb-2 text-center">
                      {[...Array(5)].map((_, i) => (
                        <i key={i} className="bi bi-star-fill text-warning"></i>
                      ))}
                    </div>
                    <p className="card-text flex-grow-1 text-center">{prod.description}</p>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Pagination des produits */}
        {totalPages > 1 && (
          <nav className="mt-4 animate__animated animate__fadeInUp" aria-label="Pagination produits">
            <ul className="pagination justify-content-center">
              <li className={`page-item ${currentPage === 1 ? "disabled" : ""}`}>
                <button className="page-link" onClick={() => goToPage(currentPage - 1)}>
                <i className="bi bi-arrow-left"></i>
                </button>
              </li>

              {[...Array(totalPages)].map((_, i) => (
                <li key={i} className={`page-item ${currentPage === i + 1 ? "active" : ""}`}>
                  <button className="page-link" onClick={() => goToPage(i + 1)}>
                    {i + 1}
                  </button>
                </li>
              ))}

              <li className={`page-item ${currentPage === totalPages ? "disabled" : ""}`}>
                <button className="page-link" onClick={() => goToPage(currentPage + 1)}>
                <i className="bi bi-arrow-right"></i>
                </button>
              </li>
            </ul>
          </nav>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-light py-3 mt-5 border-top text-center bg-secondary text-white animate__animated animate__fadeInUp">
        <div className="container text-muted">
          © 2025 ATR. Tous droits réservés.
        </div>
      </footer>

      {/* Bouton back to top */}
      <button
        id="backToTop"
        className="btn btn-secondary animate__animated animate__fadeIn"
        style={{ display: "none", position: "fixed", bottom: 20, right: 20, borderRadius: "50%", width: 50, height: 50 }}
        onClick={scrollToTop}
        aria-label="Retour en haut"
      >
        <i className="bi bi-arrow-up"></i>
      </button>
    </div>
  );
}

export default Produits;
