import React from 'react';
import ReactDOM from 'react-dom/client';
import 'bootstrap/dist/css/bootstrap.min.css';
import '../css/app.css';
import '../css/diremp-theme.css';


//layouts
import LayoutPublic from './layouts/LayoutPublic';
import LayoutAdmin from './layouts/LayoutAdmin';
import LayoutClient from './layouts/LayoutClient';
//public
import PageHome from './pagepublic/PageHome';
import ProtectedRoutes from './pageauth/ProtectedRoutes';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import NotFound from './pagepublic/NotFound';
import Categorias from './pagepublic/Categorias';
import Categoria from './pagepublic/Categoria';
//AUTH
import Login from './pageauth/Login';
import Register from './pageauth/Register';
import PanelAdmin from './pageAdmin/PanelAdmin';

// ROL ADMIN
import UserAll from './pageAdmin/UserAll';
import UserUpdate from './pageAdmin/UserUpdate';
import CategoryAll from './pageAdmin/CategoryAll';
import CategoryStore from './pageAdmin/CategoryStore';
import CategoryUpdate from './pageAdmin/CategoryUpdate';
import CompanyAll from './pageAdmin/CompanyAll';
import CompanyStore from './pageAdmin/CompanyStore';
import CompanyUpdate from './pageAdmin/CompanyUpdate';
//client
import PanelClient from './PageClient/PanelClient';
import CompanyClientAll from './PageClient/CompanyClientAll';
import CompanyUpdateClient from './PageClient/CompanyUpdateClient';
import CompanyStoreClient from './PageClient/CompanyStoreClient';



const App = () => {
    return (
        <Router> 
            <Routes> 
                {/* Layout */}
                <Route path="/" element={<LayoutPublic/>}>
                    <Route index element={<PageHome/>} />
                    <Route path="/login" element={<Login/>}/>
                    <Route path="/register" element={<Register/>}/>
                    <Route path="/*" element={<NotFound/>}/>
                    {/* PUBLIC */}
                    <Route path="/categories" element={<Categorias/>}/>
                    <Route path="/categories/:slug" element={<Categoria/>}/>
                </Route>
                {/* Admin */}
                <Route element={<ProtectedRoutes/>}>
                    <Route path="/admin" element={<LayoutAdmin/>}>
                        <Route index element={<PanelAdmin/>} />
                        <Route path="user" element={<UserAll/>}/>
                        <Route path="user/edit/:id" element={<UserUpdate/>}/>
                        { /* Categorias */}
                        <Route path="category" element={<CategoryAll/>}/>
                        <Route path="category/create" element={<CategoryStore/>}/>
                        <Route path="category/edit/:id" element={<CategoryUpdate/>}/>
                        

                       { /* Companias */}
                        <Route path="company" element={<CompanyAll/>}/>
                        <Route path="company/create" element={<CompanyStore/>}/>
                        <Route path="company/edit/:id" element={<CompanyUpdate/>}/>

                        
                    </Route>
                  {/* Client */}
                    <Route path="/client" element={<LayoutClient/>}>
                    <Route index element={<PanelClient/>} />
                    <Route path="company" element={<CompanyClientAll/>}/>
                    <Route path="company/create" element={<CompanyStoreClient/>}/>
                    <Route path="company/edit/:id" element={<CompanyUpdateClient/>}/>
                    
                       
                        
                    </Route>
                </Route>
            </Routes>
        </Router>
    );
};

export default App;

if (document.getElementById('root')) {
    const Index = ReactDOM.createRoot(document.getElementById("root"));

    Index.render(
     
            <App />

    );
}
