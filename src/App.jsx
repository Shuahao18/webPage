import { Nav } from "./components";
import {
  Project,
  Contact,
  Posting, // Ito ang component na may animation
  About,
  Officials
} from "./sections";
// 🛑 Idagdag ang useState at useCallback 🛑
import { useState, useCallback } from "react"; 

const App = () => {
  // 1. State para sa Key. Kada magbabago ito, magre-remount ang Posting.
  const [postingKey, setPostingKey] = useState(0);

  // 2. Function para I-reset ang Key (at i-trigger ang remount/animation)
  // Ginagamit ito ng Nav component (tingnan ang Hakbang 2)
  const forcePostingRemount = useCallback(() => {
    // Dagdagan ng 1 ang key para mapwersa ang component na mag-remount
    setPostingKey(prevKey => prevKey + 1);
  }, []);

  return (
    <main className='relative overflow-x-hidden '>
      {/* 3. Ipasa ang function sa Nav component */}
      {/* Ang Nav ang gagamit nito kapag kinlick ang Home/Logo */}
      <Nav onHomeClick={forcePostingRemount} /> 
      
      <section id="posting" className='padding bg-white '>
        {/* 4. Ilagay ang key sa Posting component */}
        <Posting key={postingKey} /> 
      </section>
      
      {/* (Nagdagdag ako ng 'id' para mas madaling mag-scroll ang navigation) */}
      <section id="about" className='padding '>
        <About />
      </section>
      <section id="officials" className='bg-white padding'>
        <Officials />
      </section>
      <section id="project" className='bg-white padding'>
        <Project />
      </section>
      <section id="contact" className=' bg-white padding-x padding-t '>
        <Contact />
      </section>
    </main>
  );
};

export default App;