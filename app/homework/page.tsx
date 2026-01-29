
import Appli from"../../components/Appli";
import User from"../../components/User";
import Form from"../../components/Form";
import '../homework/home.css'



const App = () => {
  return (
     <>
    
   <div className="logo">
  <img src="https://tse3.mm.bing.net/th/id/OIP.ioVLtE2eYYG2o5yoC1PFPAHaHa?rs=1&pid=ImgDetMain&o=7&rm=3" alt="logo" className="logo-2ie" />
</div>

<h5>Fiche d'inscription</h5>

<div className="block user">
  <User nom="TRAORE" 
  prenom="A.Hanaa Estelle" 
  genre="Feminin" 
  filiere="Bachelor en ingenierie" />
</div>
<h6> Cours </h6>
<div className="block cours-list">
  <Appli />
</div>
<Form/>

    </>
  );


};

export default App;

