import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import LogoCloud from '../components/LogoCloud';
import ContactForm from '../components/ContactForm';
import Pricing from '../components/Pricing';

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <section className="hero" id="accueil">
          <div className="container">
            <span className="badge">Agence IA ? n8n ? Chatbots sur mesure</span>
            <h1>
              Acc?l?rez votre croissance avec l?automatisation intelligente
              <span className="brand"> Intelliwave</span>
            </h1>
            <p className="lead">
              Nous concevons des chatbots personnalis?s et des workflows n8n qui connectent vos outils, ?liminent les t?ches r?p?titives et offrent des exp?riences clients remarquables.
            </p>
            <div className="cta">
              <a className="btn btn-primary" href="#contact">Demander un diagnostic gratuit</a>
              <a className="btn btn-ghost" href="#services">Voir nos services</a>
            </div>
          </div>
          <div className="gradient" />
        </section>

        <section className="section" id="services">
          <div className="container">
            <h2>Ce que nous faisons</h2>
            <p className="sub">Des solutions op?rationnelles, rapides ? d?ployer, orient?es ROI.</p>
            <div className="grid three">
              <div className="card">
                <h3>Chatbots sur mesure</h3>
                <p>Assistants IA adapt?s ? votre marque: support, qualification, r?servation, e?commerce, interne?</p>
                <ul>
                  <li>WhatsApp, Web, Slack, Messenger</li>
                  <li>RAG, FAQ dynamiques, m?moires</li>
                  <li>Escalade agent humain</li>
                </ul>
              </div>
              <div className="card">
                <h3>Automatisation n8n</h3>
                <p>Workflows robustes et observables: int?grations CRM, ERP, marketing, data et back?office.</p>
                <ul>
                  <li>Int?grations API & webhooks</li>
                  <li>Supervision, alertes et r??essais</li>
                  <li>Documentation et transfert</li>
                </ul>
              </div>
              <div className="card">
                <h3>Conseil & audit</h3>
                <p>Cartographie des processus, priorisation des gains rapides et feuille de route d?industrialisation.</p>
                <ul>
                  <li>Diagnostic gratuit 30 minutes</li>
                  <li>Proof?of?Concept en 1?2 semaines</li>
                  <li>Accompagnement long terme</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        <LogoCloud />

        <section className="section" id="process">
          <div className="container">
            <h2>Notre m?thode</h2>
            <div className="timeline">
              <div className="step"><span>01</span><h4>Diagnostic</h4><p>Alignement objectifs, donn?es, outils et KPI.</p></div>
              <div className="step"><span>02</span><h4>Prototype</h4><p>It?rations rapides jusqu?? validation de valeur.</p></div>
              <div className="step"><span>03</span><h4>D?ploiement</h4><p>n8n en production, s?curit? et observabilit?.</p></div>
              <div className="step"><span>04</span><h4>Am?lioration</h4><p>It?rations bas?es sur l?usage r?el et les m?triques.</p></div>
            </div>
          </div>
        </section>

        <Pricing />

        <section className="section contact" id="contact">
          <div className="container">
            <h2>Parlons de votre projet</h2>
            <p className="sub">Expliquez-nous vos processus et vos objectifs. Nous revenons sous 24h.</p>
            <ContactForm />
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
