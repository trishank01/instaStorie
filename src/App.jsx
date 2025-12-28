/* eslint-disable no-unused-vars */
import { useEffect, useState } from 'react';
import './App.css'
import StoriesApp from './components/StoriesApp'

function App() {
 /// const [isDesktop, setIsDesktop] = useState(window.innerWidth > 780);


// useEffect(() => {

//   const handleResize = () => setIsDesktop(window.innerWidth > 480);
//   window.addEventListener('resize', handleResize);
//   return () => window.removeEventListener('resize', handleResize);
// }, []);

// if (isDesktop) {
//   return (
//     <div style={{ textAlign: 'center', padding: '50px' }}>
//       <h2>Please view this app on a mobile device or resize your browser.</h2>
//     </div>
//   );
// }

  return (
    <>
   <StoriesApp/>
 
    </>
  )
}

export default App
