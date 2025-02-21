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
      <div className="container-fluid pb-5 pt-5 bg-secondary">
        <h1 className="text-center fw-bolder text-white display-3">Company Directory</h1>
      </div>
      <h1 className='text-center fw-bolder display-4 pb-3 pt-3'>Our Most Popular Companies Here!</h1>

      {/* Swiper SIEMPRE muestra las empresas más populares */}
      <div className="swiper swiper-container">
        <div className="swiper-wrapper">
          {empresasPopulares.map((empresa) => (
            <div className="swiper-slide" key={empresa.id}>
              <div className="d-flex justify-content-center align-items-center">
                <img
                  src={`/img/empresa/${empresa.urlfoto || 'default-image.jpg'}`}
                  onClick={(e) => showModal(e, empresa)}
                  className="img-fluid rounded shadow-sm rounded-pill"
                  style={{ maxHeight: '120px', width: 'auto' }}
                />
                <div className="ms-3">
                  <h3>{empresa.nombre}</h3>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="swiper-button-next"></div>
        <div className="swiper-button-prev"></div>
        <div className="swiper-pagination"></div>
      </div>

      <div className="container pb-5 pt-5">
        <div className='row justify-content-center mt-5 mb-5'>
          <div className='col-sm-8'>
            <div className="card mb-5">
              <div className="card-body">
                <p className='text-center m-5 fw-bolder fs-3'>Search</p>
                <input
                  type="search"
                  placeholder='Write a Company'
                  value={searchTerm}
                  onChange={(e) => searchCompanies(e.target.value)}
                  className='form-control rounded-pill'
                />
              </div>
            </div>
            <div className="card">
              <div className="card-body">
                {empresasFiltradas.length > 0 ? (
                  empresasFiltradas.map((empresa) => (
                    <div className='mt-3' key={empresa.id}>
                      <div className="border-bottom">
                        <h3 className='fw-bolder empresa-nombre'>
                          <a href="#" onClick={(e) => showModal(e, empresa)} className=' text-decoration-none fs-2 text-primary'>{empresa.nombre}</a>
                        </h3>
                        <p>{empresa.descripcion}</p>
                      </div>
                    </div>
                  ))
                ) : (
                  <p className="text-center text-muted">No companies found.</p>
                )}
                {modal && <Modal datamodal={datamodal} close={setModal} />}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default PageHome;
