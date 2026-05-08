type Status = 'Disponivel' | 'Em andamento' | 'Finalizado' | 'Pendente'

type CardItemProps = {
  titulo: string
  descricao: string
  status: Status
  categoria: string
  responsavel: string
}

const statusClassMap: Record<Status, string> = {
  Disponivel: 'disponivel',
  'Em andamento': 'em-andamento',
  Finalizado: 'finalizado',
  Pendente: 'pendente',
}

function CardItem({
  titulo,
  descricao,
  status,
  categoria,
  responsavel,
}: CardItemProps) {
  return (
    <article className="card-item" role="listitem">
      <div className="card-item__top">
        <span
          className={`card-item__status card-item__status--${statusClassMap[status]}`}
        >
          {status}
        </span>
        <span className="card-item__category">{categoria}</span>
      </div>

      <div className="card-item__body">
        <h3>{titulo}</h3>
        <p>{descricao}</p>
      </div>

      <div className="card-item__footer">
        <div>
          <small>Responsavel</small>
          <strong>{responsavel}</strong>
        </div>

        <button className="button button--card">Ver detalhes</button>
      </div>
    </article>
  )
}

export default CardItem
