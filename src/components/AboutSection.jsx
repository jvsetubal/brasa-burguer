import './AboutSection.css';

const PILLARS = [
  {
    title: 'Preparo artesanal',
    description: 'Cada burger é moldado diariamente e grelhado em fogo alto para selar os sucos.',
  },
  {
    title: 'Ingredientes selecionados',
    description: 'Carnes frescas, queijos maturados, bacon defumado e pão brioche de fermentação natural.',
  },
  {
    title: 'Qualidade consistente',
    description: 'Padrão rigoroso em cada etapa, da escolha do blend até a entrega quentinha.',
  },
  {
    title: 'Experiência gastronômica',
    description: 'Combinações equilibradas pensadas para quem valoriza sabor de verdade.',
  },
];

export function AboutSection() {
  return (
    <section id="sobre" className="section about-section" aria-labelledby="about-heading">
      <div className="container about-grid">
        <div className="about-media">
          <div className="about-image-frame">
            <img
              src="/images/hero-burger.jpg"
              alt="Preparo artesanal de hambúrguer na brasa na cozinha da Brasa Burger"
              className="about-image"
              loading="lazy"
            />
          </div>
        </div>

        <div className="about-content">
          <span className="section-eyebrow">Nossa História</span>
          <h2 id="about-heading" className="section-title">
            Muito mais que um hambúrguer.
          </h2>
          <p className="about-text">
            A <strong>BRASA BURGER</strong> nasceu da paixão pelo fogo, pela cozinha urbana e pelo
            respeito aos ingredientes. Unimos técnica artesanal, insumos selecionados e um ambiente
            contemporâneo para transformar um clássico em uma experiência memorável.
          </p>

          <div className="about-pillars">
            {PILLARS.map((pillar) => (
              <div key={pillar.title} className="pillar-card">
                <h3 className="pillar-title">{pillar.title}</h3>
                <p className="pillar-desc">{pillar.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
