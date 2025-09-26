import { Numeropar } from './Componentes/Numeropar.jsx';
import Cronometro from './Componentes/Cronometro.jsx';
import Ponys from './Componentes/Ponys.jsx'; 
import UserForm from './Componentes/UserForm.jsx';

function App() {
  return (
    <div className="app-container">
      <Numeropar />
      <Cronometro />
      <Ponys/>
      <UserForm />
    </div>
  )
}

export default App;