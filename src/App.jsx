//import Login from "./components/props/Login.jsx"
//import Login from "./components/state/Login.jsx"
//import Login from "./components/CSS/Login.jsx"
//import Login from "./components/tailwind/Login.jsx"
//import Login from "./components/antd/Login.jsx"

//function App() {

  //return (
    //<>
     //<Login />
    //</>
 // )
//}

//export default App



//para PF E PJ
//import LoginPF from "./components/tailwind/LoginPF.jsx";
//import LoginPJ from "./components/tailwind/LoginPJ.jsx"; 

//import { BrowserRouter, Routes, Route } from 'react-router-dom';
//import LoginPF from "./components/antd/LoginPF.jsx"
//import LoginPJ from "./components/antd/LoginPJ.jsx"


//function App() {
 // return (
    
   // <BrowserRouter>
    //  <Routes>
      
       // <Route path="/" element={<LoginPF />} />
        
        
        //<Route path="/login-pj" element={<LoginPJ />} /> 
        
      //</Routes>
   // </BrowserRouter>
 // );
//}

//export default App;



//import PessoaFormPJ from "./components/cadastrapessoa/PessoaFormPJ.jsx";
//import PessoaFormPF from "./components/cadastrapessoa/PessoaFormPF.jsx";
//import PessoaForm from "./components/cadastrapessoa/PessoaFormOO.jsx";



//function App() {

  //return (
    //<>
    // <PessoaForm />
   // </>
 // )
//}

//export default App

import { BrowserRouter as Router } from "react-router-dom";
//import AppRoutes from "./routes/AppRoutes.jsx";
import AppRoutes from "./routes/AppRoutesV2.jsx";
//import AppRoutes from "./routes/AppRoutesBack.jsx";

function App() {

  return (
    <Router>
      <AppRoutes />
    </Router>
  )
}

export default App
