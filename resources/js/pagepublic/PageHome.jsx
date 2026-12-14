import React, { useEffect, useState } from 'react';
import Config from '../Config';
import Modal from '../components/Modal';
import Swiper from 'swiper/bundle';

const PageHome = () => {
  const [empresas, setEmpresas] = useState([]);
  const [empresasPopulares, setEmpresasPopulares] = useState([]); // Empresas en el Swiper
  const [empresasFiltradas, setEmpresasFiltradas] = useState([]); // Empresas en la lista de búsqueda
  const [modal, setModal] = useState(false);
  const [datamodal, setDatamodal] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    getEmpresas();
  }, []);

  const getEmpresas = async () => {
    const response = await Config.publicEmpresas(5);
    setEmpresas(response.data);
    
    // Ordenamos por visitas para el Swiper y tomamos las 6 más populares
    const sortedEmpresas = [...response.data].sort((a, b) => b.visitas - a.visitas);
    setEmpresasPopulares(sortedEmpresas.slice(0, 6));
    setEmpresasFiltradas(response.data); // Inicia con todas las empresas visibles en la lista
  };

  const searchCompanies = async (text) => {
    setSearchTerm(text);
    if (text.trim() === '') {
      setEmpresasFiltradas(empresas); // Si el campo está vacío, muestra todas las empresas en la lista
      return;
    }
    try {
      const response = await Config.searchCompanies({ text });
      setEmpresasFiltradas(response.data);
    } catch (error) {
      console.error('Error fetching search results:', error);
    }
  };

  const showModal = (e, empresa) => {
    e.preventDefault();
    setModal(true);
    setDatamodal(empresa);
  };

  useEffect(() => {
    if (empresasPopulares.length > 0) {
      new Swiper('.swiper-container', {
        loop: true,
        autoplay: {
          delay: 4000,
        },
        slidesPerView: empresasPopulares.length < 3 ? empresasPopulares.length : 3, // Ajusta dinámicamente
        spaceBetween: 20,
        pagination: {
          el: '.swiper-pagination',
          clickable: true,
        },
        navigation: {
          nextEl: '.swiper-button-next',
          prevEl: '.swiper-button-prev',
        },
      });
    }
  }, [empresasPopulares]); // Swiper solo se reinicia si cambian las empresas populares

  return (
    <>
      <header className="de-hero">
        <div className="container">
          <span className="de-hero-badge">Company Directory</span>
          <h1>Find the company you are looking for, <span className="de-hl">without the hassle</span>.</h1>
          <p className="lead mt-3">Explore brands and businesses, check their details and contact them directly from their profile.</p>
          <form className="de-search mt-4" onSubmit={(e) => e.preventDefault()} role="search">
            <input
              type="search"
              placeholder="Search by company name…"
              value={searchTerm}
              onChange={(e) => searchCompanies(e.target.value)}
              aria-label="Search company"
            />
            <button className="btn btn-primary" type="submit">Search</button>
          </form>
          <div className="de-hero-stats">
            <div><b>{empresas.length}</b><span>companies listed</span></div>
            <div><b>{empresasPopulares.length}</b><span>most visited</span></div>
          </div>
        </div>
      </header>

      <section className="de-section pb-0">
        <div className="container">
          <div className="de-section-head">
            <div>
              <p className="de-eyebrow">Trending</p>
              <h2 className="mb-0">Our most popular companies</h2>
            </div>
            <p>Ranked by visits. Click a company to see its full profile and comments.</p>
          </div>
          {empresasPopulares.length > 0 ? (
            <div className="swiper swiper-container">
              <div className="swiper-wrapper">
                {empresasPopulares.map((empresa) => (
                  <div className="swiper-slide" key={empresa.id}>
                    <article className="de-card de-popular" onClick={(e) => showModal(e, empresa)}>
                      <div className="de-card-media">
                        {empresa.urlfoto
                          ? <img src={`/img/empresa/${empresa.urlfoto}`} alt={empresa.nombre} loading="lazy" />
                          : <div className="de-card-fallback">{empresa.nombre?.slice(0, 2).toUpperCase()}</div>}
                        <span className="de-card-visits">👁 {empresa.visitas ?? 0}</span>
                      </div>
                      <div className="de-card-body">
                        <h3 className="de-card-title">{empresa.nombre}</h3>
                        <p className="de-card-text">{empresa.descripcion}</p>
                      </div>
                    </article>
                  </div>
                ))}
              </div>
              <div className="swiper-button-next"></div>
              <div className="swiper-button-prev"></div>
              <div className="swiper-pagination"></div>
            </div>
          ) : (
            <div className="row g-4">
              {[1, 2, 3].map((n) => <div className="col-md-4" key={n}><div className="de-skeleton" /></div>)}
            </div>
          )}
        </div>
      </section>

      <section className="de-section">
        <div className="container">
          <div className="de-section-head">
            <div>
              <p className="de-eyebrow">Directory</p>
              <h2 className="mb-0">{searchTerm ? `Results for “${searchTerm}”` : 'All companies'}</h2>
            </div>
            <a className="btn btn-outline-primary" href="/categories">Browse categories</a>
          </div>
          {empresasFiltradas.length > 0 ? (
            <div className="row g-4">
              {empresasFiltradas.map((empresa) => (
                <div className="col-sm-6 col-lg-4" key={empresa.id}>
                  <article className="de-card">
                    <div className="de-card-media">
                      {empresa.urlfoto
                        ? <img src={`/img/empresa/${empresa.urlfoto}`} alt={empresa.nombre} loading="lazy" />
                        : <div className="de-card-fallback">{empresa.nombre?.slice(0, 2).toUpperCase()}</div>}
                      <span className="de-card-visits">👁 {empresa.visitas ?? 0}</span>
                    </div>
                    <div className="de-card-body">
                      <h3 className="de-card-title">
                        <a href="#" onClick={(e) => showModal(e, empresa)}>{empresa.nombre}</a>
                      </h3>
                      <p className="de-card-text">{empresa.descripcion}</p>
                      <div className="de-card-meta">
                        {empresa.direccion && <span>📍 {empresa.direccion}</span>}
                        <a href="#" onClick={(e) => showModal(e, empresa)}>View profile →</a>
                      </div>
                    </div>
                  </article>
                </div>
              ))}
            </div>
          ) : (
            <div className="de-empty">
              <div className="de-empty-icon">🔍</div>
              <h3>No companies found</h3>
              <p className="mb-3">Try another name or explore the categories.</p>
              <a className="btn btn-primary" href="/categories">View categories</a>
            </div>
          )}
          {modal && <Modal datamodal={datamodal} close={setModal} />}
        </div>
      </section>
    </>
  );
};

export default PageHome;
