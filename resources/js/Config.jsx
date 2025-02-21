import axios from 'axios';

const base_api_url = "http://localhost:8000/api/v1";
axios.interceptors.request.use((config) => {
  const token = sessionStorage.getItem('token'); // o 'localStorage', dependiendo de tu implementación
  if (token) {
      config.headers['Authorization'] = `Bearer ${token}`;
  }
  return config;
});
// Crea una instancia de Axios
const api = axios.create({
    baseURL: base_api_url,
});

// Interceptor para agregar el token a todas las solicitudes
api.interceptors.request.use(
    (config) => {
        const token = sessionStorage.getItem("token");
        if (token) {
            // Si el token está presente, lo agregamos al encabezado Authorization
            config.headers["Authorization"] = `Bearer ${token}`;
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);
export default{
    getRegister:(data)=>axios.post(`${base_api_url}/auth/register`, data),
    getLogin:(data)=>axios.post(`${base_api_url}/auth/login`, data),
    getLogout: () => axios.get(`${base_api_url}/auth/logout`, ),
      //ROL ADMIN
      //usuarios
      getUserAll: () => axios.get(`${base_api_url}/admin/user`, ),
      getUserById: (id) => axios.get(`${base_api_url}/admin/user/${id}`, ),
      getUserUpdate: (data, id) => axios.put(`${base_api_url}/admin/user/${id}`, data),
      //categorias
      getCategoryAll: () => axios.get(`${base_api_url}/admin/category`,  ),
      getCategoryStore: (data) => axios.post(`${base_api_url}/admin/category`, data),
      getCategoryById: (id) => axios.get(`${base_api_url}/admin/category/${id}`, ),
      getCategoryUpdate: (data, id) => axios.put(`${base_api_url}/admin/category/${id}`, data),
      getCategoryDeleteById: (id) => axios.delete(`${base_api_url}/admin/category/${id}`, ),
      //companias
      getCompanyAll: () => axios.get(`${base_api_url}/admin/company`, ),
      getCompanyStore: (data) => axios.post(`${base_api_url}/admin/company`, data),
      getCompanyById: (id) => axios.get(`${base_api_url}/admin/company/${id}`, ),
      getCompanyUpdate: (data, id) => axios.put(`${base_api_url}/admin/company/${id}`, data),
      getCompanyDeleteById: (id) => axios.delete(`${base_api_url}/admin/company/${id}`, ),

      // ROL CLIENT
      getCompanyAllClient: () => axios.get(`${base_api_url}/client/company`, ),
      getCompanyStoreClient: (data) => axios.post(`${base_api_url}/client/company`, data),
      getCompanyByIdClient: (id) => axios.get(`${base_api_url}/client/company/${id}`, ),
      getCompanyUpdateClient: (data, id) => axios.put(`${base_api_url}/client/company/${id}`, data),
      getCompanyDeleteByIdClient: (id) => axios.delete(`${base_api_url}/client/company/${id}`, ),

      //Public
      publicEmpresas: (data) => axios.get(`${base_api_url}/public/company/${data}`, data, ),
      searchCompanies: (data) => axios.post(`${base_api_url}/public/companies/search`, data, ),
      categoryAll: () => axios.get(`${base_api_url}/public/categories`, ),
      categoryBySlug: (slug) => axios.get(`${base_api_url}/public/categories/${slug}`, ),

      incrementVisit:(companyId) => axios.post(`${base_api_url}/public/company/${companyId}/increment-visits`, ),

      getComments: (companyId) => axios.get(`${base_api_url}/public/company/${companyId}/comments`,),
      getCommentStore: (companyId, data) => axios.post(`${base_api_url}/public/company/${companyId}/comments`, data),
      getCommentupdate: (data, id) => axios.put(`${base_api_url}/public/company/comments/${id}`, data),
      getCommentDelete: (companyId, commentId) => axios.delete(`${base_api_url}/public/company/${companyId}/comments/${commentId}`),







      

}

