import { BrowserRouter, Link, Route, Routes } from "react-router-dom";
const App = () => {
  function Home() {
    return <h2>This is Home Page</h2>;
  }
  function About() {
    return <h2>This is About Page</h2>;
  }
  function Contact() {
    return <h2>This is Contact Page</h2>;
  }
  function Login() {
    return <h2>This is Login Page</h2>;
  }
  function KLU() {
    return (
      <div>
        <h2>KLU Link</h2>
        <a href="https://www.kluniversity.in" target="_blank" rel="noopener noreferrer">
          Go to KLU
        </a>
      </div>
    );
  }

  return (
    <BrowserRouter>
      <>
        <nav>
          <Link to="/">Home</Link> |
          <Link to="/about">About us</Link> |
          <Link to="/contact">Contact us</Link> |
          <Link to="/login">Login</Link> |
          <Link to="/klu">KLU</Link> |
          <a href="https://newerp.kluniversity.in/" target="_blank" rel="noopener noreferrer">ERP</a>
        </nav>

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/login" element={<Login />} />
          <Route path="/klu" element={<KLU />} />
        </Routes>
      </>
    </BrowserRouter>
  );
};

export default App;
