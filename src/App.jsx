import './App.css';
import Header from './components/Header';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects'; 
import Contact from './components/Contact'; 
import Footer from './components/Footer'; 


function App() {
    const skills = ['JavaScript', 'React', 'CSS', 'HTML'];

    const projects = [
    {
      title: 'Portfolio Website',
      description: 'My personal portfolio built with React.',
      tech: 'React, CSS'
    },
    {
      title: 'To-Do App',
      description: 'A simple task manager application.',
      tech: 'React'
    }
  ];

  return ( 
    <div className="container">
      <Header />
      <About />
      <Skills skills={skills} />
      <Projects projects={projects} />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;
