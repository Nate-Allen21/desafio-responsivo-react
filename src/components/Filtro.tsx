type Status = 'Disponivel' | 'Em andamento' | 'Finalizado' | 'Pendente'

type FiltroProps = {
  filtros: Array<'Todos' | Status>
  filtroAtivo: 'Todos' | Status
  onFiltroChange: (filtro: 'Todos' | Status) => void
  busca: string
  onBuscaChange: (valor: string) => void
  totalResultados: number
}

function Filtro({
  filtros,
  filtroAtivo,
  onFiltroChange,
  busca,
  onBuscaChange,
  totalResultados,
}: FiltroProps) {
  return (
    <section className="panel filters">
      <div>
        <p className="panel__eyebrow">Filtros</p>
        <h2 className="panel__title">Organize os cards por status</h2>
      </div>

      <div className="filters__toolbar">
        <label className="search-field">
          <span>Buscar por nome ou categoria</span>
          <input
            type="text"
            value={busca}
            onChange={(event) => onBuscaChange(event.target.value)}
            placeholder="Ex.: sala, curso, atendimento"
          />
        </label>

        <div className="filters__group" role="group" aria-label="Filtrar cards">
          {filtros.map((filtro) => (
            <button
              key={filtro}
              className={`filter-button ${
                filtroAtivo === filtro ? 'filter-button--active' : ''
              }`}
              onClick={() => onFiltroChange(filtro)}
            >
              {filtro}
            </button>
          ))}
        </div>
      </div>

      <p className="filters__results">{totalResultados} item(ns) encontrado(s).</p>
    </section>
  )
}

export default Filtro
