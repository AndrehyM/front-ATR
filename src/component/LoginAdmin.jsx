import React from 'react';
import { useForm } from 'react-hook-form';
import { Link, useNavigate } from 'react-router-dom';
import Swal from 'sweetalert2';
import axios from 'axios';
import 'bootstrap-icons/font/bootstrap-icons.min.css';
import 'animate.css/animate.min.css';
import './auth.css';

function LoginAdmin() {
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm();

  const onSubmit = async (data) => {
    try {
      const response = await axios.post('http://localhost:8080/api/admin/login', {
        username: data.username,
        password: data.password,
      });

      console.log("Réponse login:", response.data); // DEBUG

      // Récupérer le token, gestion sécurisée en cas d'absence
      const token = response.data?.token;

      if (!token) throw new Error("Token non reçu");

      localStorage.setItem('token', token);

      Swal.fire({
        icon: 'success',
        title: 'Connexion réussie',
        text: `Bienvenue ${data.username} !`,
        timer: 2000,
        showConfirmButton: false,
      });

      navigate('/admin/produits');
    } catch (error) {
      console.error(error);
      Swal.fire({
        icon: 'error',
        title: 'Échec de la connexion',
        text:
          error.response?.data?.message ||
          error.response?.data || 
          error.message ||
          "Nom d'utilisateur ou mot de passe invalide.",
      });
    }
  };

  return (
    <div className="d-flex align-items-center vh-100 auth-bg">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-md-5">
            <div className="auth-box animate__animated animate__fadeInDown text-white">
              <Link className="text-center btn btn-primary" to={'/'} id='btnconnexion'>
                <i className="bi bi-arrow-left"></i>
              </Link>
              <div className="text-center mb-4">
                <h2 className="h3">Authentification Admin</h2>
              </div>

              <form onSubmit={handleSubmit(onSubmit)}>
                
                <div className="mb-3">
                  <input
                    type="text"
                    id="username"
                    className={`form-control ${errors.username ? 'is-invalid' : ''}`}
                    placeholder="Entrer votre nom d'utilisateur"
                    {...register('username', { required: "Nom d'utilisateur requis" })}
                  />
                  {errors.username && (
                    <div className="invalid-feedback d-block">{errors.username.message}</div>
                  )}
                </div>

                
                <div className="mb-3">
                  <input
                    type="password"
                    id="password"
                    className={`form-control ${errors.password ? 'is-invalid' : ''}`}
                    placeholder="Entrer votre mot de passe"
                    {...register('password', {
                      required: 'Mot de passe requis',
                      minLength: {
                        value: 8,
                        message: 'Mot de passe trop court (min 8 caractères)',
                      },
                    })}
                  />
                  {errors.password && (
                    <div className="invalid-feedback d-block">{errors.password.message}</div>
                  )}
                </div>

                <button
                  type="submit"
                  className="btn btn-primary btn-lg w-100 mb-3"
                  disabled={isSubmitting} id='btnconnexion'
                >
                  {isSubmitting ? (
                    <span
                      className="spinner-border spinner-border-sm"
                      role="status"
                      aria-hidden="true"
                    ></span>
                  ) : (
                    'Connexion'
                  )}
                </button>
              </form>

              <p className="text-muted mt-3 text-center">
                Site Web ATR 2025 by Andrehy Mivonona
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default LoginAdmin;
