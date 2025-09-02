'use client'
import { useState } from 'react';
import Head from 'next/head';
import Image from "next/image"

import Img_netflix from "./imgs/netflix.webp"
import Img_primevideo from "./imgs/primevideo.png"
import Img_capcut from "./imgs/capcut.png"
import { useRouter } from "next/navigation";

// Componente Header
const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="header">
      <div className="container">
        <div className="logo">
          <h2>VitrineMR</h2>
        </div>
        <nav className={`nav ${isMenuOpen ? 'nav-open' : ''}`}>
          <ul>
            <li><a href="#consultas">Consultas</a></li>
            <li><a href="#produtos">Produtos</a></li>
            <li><a href="#ccs">CCS</a></li>
            <li><a href="#contato">Contato</a></li>
          </ul>
        </nav>
        <button 
          className="menu-toggle"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          ☰
        </button>
      </div>
    </header>
  );
};

// Componente Hero
const Hero = () => {
  return (
    <section className="hero">
      <div className="container">
        <div className="hero-content">
          <h1>Bem-vindo ao Nosso Site</h1>
          <p>Oferecemos soluções completas para suas necessidades digitais</p>
          <button className="cta-button">Começar Agora</button>
        </div>
      </div>
    </section>
  );
};

// Componente Consultas
const Consultas = () => {

  const router = useRouter()

  function redirect() {
    router.push("https://wa.me/5519994378031?text=Olá,%20quero%20saber%20mais%20sobre%20o%20produto!")
  }

  return (
    <section id="consultas" className="section">
      <div className="container">
        <h2>Consultas</h2>
        <div className="cards-grid">
          <div className="card">
            <h3>Consultas Digital</h3>
            <p>Consulte em nosso grupo, CPF, NOME, TELEFONE, PLACA, RG, IP, CEP, VIZINHOS, entre outros</p>
            <button onClick={() => redirect()} style={{width:130, height:35, border:"none", borderRadius:5, backgroundColor:"rgba(64, 144, 235, 1)", color:"white", cursor:"pointer"}}>COMPRAR</button>
          </div>
          <div className="card">
            <h3>Todas as bases</h3>
            <p>Todas as bases atualizadas 2025</p>
          </div>
          <div className="card">
            <h3>Api</h3>
            <p>Aqui pode comprar API para seu negocio</p>
          </div>
        </div>
      </div>
    </section>
  );
};

// Componente Produtos
const Produtos = () => {

  const router = useRouter()
  const [menucompra, setmenucompra] = useState(false)
  const [linkurl, setlink] = useState("")

  const produtos = [
    { nome: 'NETFLIX 1 MES', preco: 'R$ 12', descricao: '3 TELA', img: Img_netflix, estoque:5, link: "https://boltpagamentos.com.br/checkout/6a78e582-16b8-4d87-b521-bc0819501166?offer=f5d69298-c7eb-47a4-bb56-68239265c80e"},
    { nome: 'PRIME VIDEO 3 MES', preco: 'R$ 35', descricao: 'COMPLETA', img: Img_primevideo, estoque: 2, link: "https://boltpagamentos.com.br/checkout/057d91cc-ee2f-407e-8a56-d7f6fda6c7e5?offer=5aa42fbb-712e-484a-8a8d-5a0d7bf91bb5" },
    { nome: 'CAPCUT INFINITO', preco: 'R$ 25', descricao: 'App Completo', img:Img_capcut, estoque: 9999, link: "https://boltpagamentos.com.br/checkout/5d5be24f-6e3d-4c34-b05b-991af26ad707?offer=955db0bc-9b34-4ad1-a6fd-64077553560a" }
  ];

  function openMenuCompra(link){
    setmenucompra(true)
    setlink(link)
    console.log(menucompra)
    //router.push(link)
  }

  function compraragora() {
    router.push(linkurl)
  }

  return (
    <section id="produtos" className="section">
      
      <div className="container">
        {menucompra ? (
        <div className='menucompra'>
            <p style={{color:"red", fontWeight:1000, fontSize:25, cursor:"pointer"}} onClick={() => setmenucompra(false)}>X</p>
            <p>Precisamos do seu e-mail para concluir a compra. Após a confirmação, o produto será enviado diretamente para ele.</p>
            <input placeholder='email'></input>
            <button onClick={() => compraragora()}>Comprar</button>

        </div>
      ): (
        <div></div>
      )}
        <h2>Produtos</h2>
        <div className="products-grid">
          {produtos.map((produto, index) => (
            <div key={index} className="product-card">
              <Image src={produto.img} width={100} height={60} alt='image'></Image>
              <h3>{produto.nome}</h3>
              <div className="price">{produto.preco}</div>
              <p>{produto.descricao}</p>
              <p>Disponivel: {produto.estoque}</p>
              <button className="product-button" onClick={() => openMenuCompra(produto.link)}>Comprar</button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Componente CSS
const CssSection = () => {

  const router = useRouter()

  function redirect() {
    router.push("https://wa.me/5519994378031?text=Olá,%20quero%20saber%20mais%20sobre%20o%20produto!")
  }

  return (
    <section id="ccs" className="section">
      <div className="container">
        <h2>INFOS CCS Completa</h2>
        <div className="css-showcase">
          <div className="showcase-item">
            <h3>INFO CC</h3>
            <p>Número do cartão, Validade, Código de segurança, CPF</p>
            <button onClick={() => redirect()} style={{width:130, height:35, border:"none", borderRadius:5, backgroundColor:"rgba(64, 144, 235, 1)", color:"white", cursor:"pointer"}}>COMPRAR</button>
          </div>
          <div className="showcase-item">
            <h3>CCS, BR e EUA</h3>
            <p>(CCs) brasileiros e americanos</p>
          </div>
          <div className="showcase-item">
            <h3>Devolução de compra</h3>
            <p>Caso o produto não funcione conforme o esperado, garantimos a devolução integral do valor pago</p>
          </div>
        </div>
      </div>
    </section>
  );
};

// Componente Contato
const Contato = () => {
  const [formData, setFormData] = useState({
    nome: '',
    email: '',
    mensagem: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Dados do formulário:', formData);
    alert('Mensagem enviada com sucesso!');
    setFormData({ nome: '', email: '', mensagem: '' });
  };

  return (
    <section id="contato" className="section">
      <div className="container">
        <h2>Contato</h2>
        <div className="contact-content">
          <div className="contact-info">
            <h3>Entre em Contato</h3>
            <p>📧 andressamayer2025@gmail.com</p>
            <p>📱 (19) 99437-8031</p>
          </div>
          <form className="contact-form" onSubmit={handleSubmit}>
            <input
              type="text"
              name="nome"
              placeholder="Seu Nome"
              value={formData.nome}
              onChange={handleChange}
              required
            />
            <input
              type="email"
              name="email"
              placeholder="Seu Email"
              value={formData.email}
              onChange={handleChange}
              required
            />
            <textarea
              name="mensagem"
              placeholder="Sua Mensagem"
              rows="5"
              value={formData.mensagem}
              onChange={handleChange}
              required
            ></textarea>
            <button type="submit">Enviar Mensagem</button>
          </form>
        </div>
      </div>
    </section>
  );
};

// Componente Footer
const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <p>&copy; 2025 MeuSite. Todos os direitos reservados.</p>
      </div>
    </footer>
  );
};

// Componente Principal
export default function Home() {
  return (
    <>
      <Head>
        <title>VitrineMr</title>
        <meta name="description" content="Soluções completas para suas necessidades digitais" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <div className="app">
        <Header />
        <main>
          <Hero />
          <Consultas />
          <Produtos />
          <CssSection />
          <Contato />
        </main>
        <Footer />
      </div>
    </>
  );
}