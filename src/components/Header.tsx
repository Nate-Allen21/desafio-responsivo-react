type HeaderProps = {
  titulo: string
  subtitulo: string
  links: string[]
  temaEscuro: boolean
  onAlternarTema: () => void
  onAdicionarCard: () => void
}

function Header({
  titulo,
  subtitulo,
  links,
  temaEscuro,
  onAlternarTema,
  onAdicionarCard,
}: HeaderProps) {
  return (
    <header className="hero">
      <div className="hero__info">
        <p className="hero__eyebrow">Painel de Organizacao</p>
        <h1>{titulo}</h1>
        <p className="hero__subtitle">{subtitulo}</p>
      </div>

      <nav className="hero__menu" aria-label="Menu principal">
        {links.map((link) => (
          <a href="/" key={link} onClick={(event) => event.preventDefault()}>
            {link}
          </a>
        ))}
      </nav>

      <div className="hero__actions">
        <button className="button button--secondary" onClick={onAlternarTema}>
          {temaEscuro ? 'Modo claro' : 'Modo escuro'}
        </button>
        <button className="button" onClick={onAdicionarCard}>
          Adicionar card
        </button>
      </div>
    </header>
  )
}

export default Header
