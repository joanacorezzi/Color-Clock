// Using date-fns to display the current date and time 
import './App.css';
import { format } from 'date-fns';

//Main app content: Clock that displays current  date and time 
function App() {
  return (
    //container to center the clock on the page
   <div className='clock-container'> 
    <p className='clock-text'>{format(new Date(),  'PPpp')}</p>
   </div>
  )
}

//Export the component 
export default App
