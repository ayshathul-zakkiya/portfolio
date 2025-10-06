import react from 'react';
import Header from './components/header';
import AboutMe from './components/aboutMe';
import ProjectsSection from './components/projectsSection';
import Footer from './components/footer';

function App() {
  return (
    <div>
      <Header />
      <AboutMe />

      <ProjectsSection />
      <Footer />
    </div>
  );
}

export default App;
