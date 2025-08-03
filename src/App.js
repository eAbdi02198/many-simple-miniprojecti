
import './App.css';
import Booklist from './Booklist';
import DeletItem from './DeletItem';
import FormValid from './FormValid';
import Modal from './Modal';
import ProuductCard from './ProuductCard';
import Quiz from './Quiz';
import Trip from './Trip';
import Users from './Users';
function App() {
  return (
    <div className="App">
  <FormValid></FormValid>
  <Quiz></Quiz>
  <Trip></Trip>
<Users></Users>
<Modal></Modal>
<DeletItem></DeletItem>
<Booklist></Booklist>
<ProuductCard></ProuductCard>
    </div>
  );
}

export default App;
