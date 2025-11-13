import React, { useEffect, useState } from "react";
import Swal from "sweetalert2";

import { Link, useNavigate } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.min.css";
import "animate.css/animate.min.css";

import logo from "../assets/logos1.png";    // avatar admin
import logo1 from "../assets/logos.png";  // logo site

const apiUrl = "http://localhost:8080/api/produits";

export default function AdminDashboard() {
   
  const [produits, setProduits] = useState([]);
  const [editingProduit, setEditingProduit] = useState(null);
  const [formData, setFormData] = useState({
    nom: "",
    description: "",
    imageUrl: "",
  });
  const [imageFile, setImageFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [searchNom, setSearchNom] = useState("");
  const [openDropdown, setOpenDropdown] = useState(false);
  const [isNavCollapsed, setIsNavCollapsed] = useState(true);

  const navigate = useNavigate();

  const fetchProduits = async (nom = "") => {
    setLoading(true);
    try {
      const url = nom.trim()
        ? `${apiUrl}/search/nom?nom=${encodeURIComponent(nom)}`
        : apiUrl;
      const res = await fetch(url);
      if (!res.ok) throw new Error("Erreur chargement produits");
      const data = await res.json();
      setProduits(data);
    } catch (error) {
      console.error(error);
      Swal.fire("Erreur", "Impossible de charger les produits", "error");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProduits();
  }, []);

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleFileChange = (e) => {
    setImageFile(e.target.files[0]);
  };

  const openAddModal = () => {
    setEditingProduit(null);
    setFormData({ nom: "", description: "", imageUrl: "" });
    setImageFile(null);
    setModalOpen(true);
  };

  const openEditModal = (produit) => {
    setEditingProduit(produit);
    setFormData({
      nom: produit.nom || "",
      description: produit.description || "",
      imageUrl: produit.imageUrl || "",
    });
    setImageFile(null);
    setModalOpen(true);
  };

  const closeModal = () => setModalOpen(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.nom.trim()) {
      Swal.fire("Erreur", "Le nom du produit est obligatoire", "error");
      return;
    }
    if (!imageFile && !editingProduit) {
      Swal.fire("Erreur", "L'image du produit est obligatoire", "error");
      return;
    }

    try {
      const formPayload = new FormData();

      const produitData = {
        nom: formData.nom,
        description: formData.description,
        imageUrl: formData.imageUrl,
      };

      formPayload.append(
        "produit",
        new Blob([JSON.stringify(produitData)], { type: "application/json" })
      );

      if (imageFile) formPayload.append("image", imageFile);

      const token = localStorage.getItem("token");
      if (!token) {
        Swal.fire("Erreur", "Vous devez être connecté", "error");
        return;
      }

      const res = await fetch(editingProduit ? `${apiUrl}/${editingProduit.id}` : apiUrl, {
        method: editingProduit ? "PUT" : "POST",
        headers: {
          Authorization: `Bearer ${token}`,
        },
        body: formPayload,
      });

      if (!res.ok) {
        const errorData = await res.json().catch(() => ({}));
        throw new Error(errorData.message || "Erreur lors de la sauvegarde");
      }

      Swal.fire("Succès", `Produit ${editingProduit ? "modifié" : "ajouté"}`, "success");
      await fetchProduits();
      closeModal();
    } catch (error) {
      Swal.fire("Erreur", error.message, "error");
    }
  };

  const handleDelete = async (id) => {
    const result = await Swal.fire({
      title: "Confirmer suppression ?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Oui, supprimer",
      cancelButtonText: "Annuler",
    });

    if (result.isConfirmed) {
      try {
        const token = localStorage.getItem("token");
        if (!token) {
          Swal.fire("Erreur", "Vous devez être connecté", "error");
          return;
        }

        const res = await fetch(`${apiUrl}/${id}`, {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        if (!res.ok) throw new Error("Erreur suppression");
        await fetchProduits();
        Swal.fire("Supprimé!", "Produit supprimé.", "success");
      } catch (error) {
        Swal.fire("Erreur", error.message, "error");
      }
    }
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    fetchProduits(searchNom);
  };

  // Nouvelle fonction logout
  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <div
      className=" d-flex flex-column"
      style={{ minHeight: "100vh", backgroundColor: "#fff" }}
    >
      <nav className="navbar navbar-expand-md navbar-light bg-white shadow-sm px-3 px-md-4">
        <Link className="navbar-brand d-flex align-items-center">
          <img src={logo1} alt="Logo" style={{ width: 40 }} className="me-2" />
        </Link>
        <button
          className="navbar-toggler"
          type="button"
          aria-expanded={!isNavCollapsed}
          onClick={() => setIsNavCollapsed(!isNavCollapsed)}
        >
          <span className="navbar-toggler-icon" />
        </button>

        <div
          className={`${isNavCollapsed ? "collapse" : ""} navbar-collapse justify-content-center`}
        >
          <ul className="navbar-nav mb-2 mb-md-0">
            {[ 
              { to: "/admin/produits", label: "Dashboard", icon: "house-fill" },
              
            ].map((item, i) => (
              <li className="nav-item" key={i}>
                <Link
                  to={item.to}
                  className="nav-link d-flex align-items-center gap-1 fw-semibold"
                >
                  <i className={`bi bi-${item.icon} fs-5`}></i>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="d-flex align-items-center ms-auto position-relative">
          <span className="me-2 text-black"> admin</span>
          <img
            src={logo}
            alt="User"
            className="rounded-circle"
            width={40}
            height={40}
            onClick={() => setOpenDropdown(!openDropdown)}
            style={{ cursor: "pointer", border: "2px solid #007bff" }}
          />
          {openDropdown && (
            <ul className="dropdown-menu dropdown-menu-end show animate__animated animate__fadeInDown mt-2">
              <li>
                <button
                  className="dropdown-item btn btn-link"
                  onClick={handleLogout}
                  style={{ cursor: "pointer" }}
                >
                  Se déconnecter
                </button>
              </li>
            </ul>
          )}
        </div>
      </nav>

      <div className="container mt-4 flex-grow-1 d-flex flex-column">
        <h2>Gestion des produits</h2>

        <button className="btn btn-primary mb-3 align-self-start" onClick={openAddModal}>
          + Ajouter un produit
        </button>

        <form className="mb-3 d-flex" onSubmit={handleSearchSubmit}>
          <input
            type="text"
            className="form-control me-2"
            placeholder="Rechercher par nom"
            value={searchNom}
            onChange={(e) => setSearchNom(e.target.value)}
          />
          <button className="btn btn-outline-primary" type="submit">
          <i className="bi bi-search"></i>
          </button>
        </form>

        {loading ? (
          <div>Chargement...</div>
        ) : (
          <table className="table table-striped align-middle">
            <thead>
              <tr>
                <th>Nom</th>
                <th>Description</th>
                <th>Image</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {produits.length === 0 ? (
                <tr>
                  <td colSpan="4" className="text-center">
                    Aucun produit
                  </td>
                </tr>
              ) : (
                produits.map((prod) => (
                  <tr key={prod.id}>
                    <td>{prod.nom}</td>
                    <td>{prod.description}</td>
                    <td>
                      {prod.imageUrl ? (
                        <img
                          src={
                            prod.imageUrl.startsWith("http")
                              ? prod.imageUrl
                              : "http://localhost:8080" + prod.imageUrl
                          }
                          alt={prod.nom}
                          style={{ width: 40, height: 40, objectFit: "cover" }}
                        />
                      ) : (
                        "N/A"
                      )}
                    </td>
                    <td>
                      <button
                        className="btn btn-primary btn-sm me-2"
                        onClick={() => openEditModal(prod)}
                      >
                        <i className="bi bi-pen"></i>
                      </button>
                      <button
                        className="btn btn-danger btn-sm"
                        onClick={() => handleDelete(prod.id)}
                      >
                        <i className="bi bi-trash"></i>
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        )}
      </div>

      {modalOpen && (
        <div
          className="modal fade show"
          tabIndex="-1"
          style={{ display: "block", backgroundColor: "rgba(255,255,255,0.9)" }}
          onClick={closeModal}
        >
          <div className="modal-dialog" onClick={(e) => e.stopPropagation()}>
            <div className="modal-content">
              <form onSubmit={handleSubmit} encType="multipart/form-data">
                <div className="modal-header">
                  <h5 className="modal-title">{editingProduit ? "Modifier Produit" : "Ajouter Produit"}</h5>
                  <button type="button" className="btn-close" onClick={closeModal}></button>
                </div>
                <div className="modal-body">
                  <div className="mb-3">
                    <label>Nom</label>
                    <input
                      type="text"
                      name="nom"
                      className="form-control"
                      value={formData.nom}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div className="mb-3">
                    <label>Description</label>
                    <textarea
                      name="description"
                      className="form-control"
                      value={formData.description}
                      onChange={handleChange}
                    />
                  </div>
                  <div className="mb-3">
                    <label>Image produit</label>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleFileChange}
                      className="form-control"
                      required={!editingProduit}
                    />
                    {editingProduit && !imageFile && (
                      <img
                        src={
                          formData.imageUrl.startsWith("http")
                            ? formData.imageUrl
                            : "http://localhost:8080" + formData.imageUrl
                        }
                        alt="Image actuelle"
                        style={{ width: 80, height: 80, objectFit: "cover", marginTop: 10 }}
                      />
                    )}
                  </div>
                </div>
                <div className="modal-footer">
                  <button type="button" className="btn btn-secondary" onClick={closeModal}>
                    Annuler
                  </button>
                  <button type="submit" className="btn btn-primary">
                    {editingProduit ? "Modifier" : "Ajouter"}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      <footer className="text-center py-3 bg-white border-top mt-auto">
        <small className="text-muted">© 2025 Admin Dashboard. Tous droits réservés.</small>
      </footer>
    </div>
  );
}
