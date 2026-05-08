import { useState } from 'react'
import './App.css'
import CardItem from './components/CardItem'
import Filtro from './components/Filtro'
import Header from './components/Header'

type Status = 'Disponivel' | 'Em andamento' | 'Finalizado' | 'Pendente'

type Item = {
  id: number
  titulo: string
  descricao: string
  status: Status
  categoria: string
  responsavel: string
}

const itensIniciais: Item[] = [
  {
    id: 1,
    titulo: 'Plano de estudo de React',
    descricao: 'Organizar aulas da semana e revisar hooks principais.',
    status: 'Em andamento',
    categoria: 'Estudos',
    responsavel: 'Turma Front-end',
  },
  {
    id: 2,
    titulo: 'Sala Maker 02',
    descricao: 'Disponivel para reservas de monitoria no turno da tarde.',
    status: 'Disponivel',
    categoria: 'Salas',
    responsavel: 'Coordenação',
  },
  {
    id: 3,
    titulo: 'Atendimento pedagógico',
    descricao: 'Reuniao individual com alunos que precisam de reforço.',
    status: 'Pendente',
    categoria: 'Atendimentos',
    responsavel: 'Profa. Camila',
  },
  {
    id: 4,
    titulo: 'Checklist do laboratório',
    descricao: 'Conferir equipamentos antes da prática de sexta-feira.',
    status: 'Finalizado',
    categoria: 'Tarefas',
    responsavel: 'Equipe Técnica',
  },
  {
    id: 5,
    titulo: 'Agendamento de apresentações',
    descricao: 'Definir horários para os grupos apresentarem o projeto final.',
    status: 'Em andamento',
    categoria: 'Agendamentos',
    responsavel: 'Secretaria',
  },
  {
    id: 6,
    titulo: 'Curso de UI Responsiva',
    descricao: 'Turma aberta para novas inscrições até sexta-feira.',
    status: 'Disponivel',
    categoria: 'Cursos',
    responsavel: 'Núcleo Digital',
  },
  {
    id: 7,
    titulo: 'Lista de presença do reforço',
    descricao: 'Atualizar faltas e observações da turma do período noturno.',
    status: 'Pendente',
    categoria: 'Alunos',
    responsavel: 'Coordenação Pedagógica',
  },
]

const filtros: Array<'Todos' | Status> = [
  'Todos',
  'Disponivel',
  'Em andamento',
  'Finalizado',
  'Pendente',
]

function App() {
  const [filtroAtivo, setFiltroAtivo] = useState<'Todos' | Status>('Todos')
  const [busca, setBusca] = useState('')
  const [temaEscuro, setTemaEscuro] = useState(false)
  const [itens, setItens] = useState<Item[]>(itensIniciais)

  const itensFiltrados = itens.filter((item) => {
    const correspondeAoStatus =
      filtroAtivo === 'Todos' || item.status === filtroAtivo
    const termo = busca.trim().toLowerCase()
    const correspondeABusca =
      termo.length === 0 ||
      item.titulo.toLowerCase().includes(termo) ||
      item.categoria.toLowerCase().includes(termo)

    return correspondeAoStatus && correspondeABusca
  })

  const resumoStatus = filtros.slice(1).map((status) => ({
    status,
    total: itens.filter((item) => item.status === status).length,
  }))

  const adicionarNovoCard = () => {
    const proximoId = itens.length + 1

    const novoItem: Item = {
      id: proximoId,
      titulo: `Nova tarefa ${proximoId}`,
      descricao: 'Card criado para registrar uma nova atividade da equipe.',
      status: 'Pendente',
      categoria: 'Tarefas',
      responsavel: 'Equipe de apoio',
    }

    setItens((estadoAtual) => [novoItem, ...estadoAtual])
    setFiltroAtivo('Todos')
    setBusca('')
  }

  return (
    <main className={`app-shell ${temaEscuro ? 'theme-dark' : ''}`}>
      <div className="app-background" aria-hidden="true" />

      <section className="dashboard">
        <Header
          titulo="Painel de Organizacao"
          subtitulo="Controle de atividades da turma, salas e atendimentos em um unico lugar."
          links={['Inicio', 'Relatorios', 'Configuracoes']}
          temaEscuro={temaEscuro}
          onAlternarTema={() => setTemaEscuro((estadoAtual) => !estadoAtual)}
          onAdicionarCard={adicionarNovoCard}
        />

        <div className="dashboard__content">
          <aside className="dashboard__sidebar">
            <div className="panel panel--soft">
              <p className="panel__eyebrow">Resumo rapido</p>
              <h2 className="panel__title">Status do dia</h2>

              <div className="status-overview">
                {resumoStatus.map((item) => (
                  <div className="status-chip" key={item.status}>
                    <span>{item.status}</span>
                    <strong>{item.total}</strong>
                  </div>
                ))}
              </div>
            </div>

            <div className="panel panel--soft">
              <p className="panel__eyebrow">Responsividade</p>
              <p className="panel__text">
                No computador os cards ficam em 3 colunas, no tablet em 2 e no
                celular em 1 coluna com melhor leitura e espacos ajustados.
              </p>
            </div>
          </aside>

          <section className="dashboard__main">
            <Filtro
              filtros={filtros}
              filtroAtivo={filtroAtivo}
              onFiltroChange={setFiltroAtivo}
              busca={busca}
              onBuscaChange={setBusca}
              totalResultados={itensFiltrados.length}
            />

            <div className="cards" role="list">
              {itensFiltrados.map((item) => (
                <CardItem key={item.id} {...item} />
              ))}
            </div>

            {itensFiltrados.length === 0 ? (
              <div className="empty-state">
                <h3>Nenhum item encontrado</h3>
                <p>
                  Ajuste o filtro ou a busca para visualizar outros cards do
                  painel.
                </p>
              </div>
            ) : null}

            <section className="reflection panel">
              <p className="panel__eyebrow">Respostas de reflexao</p>
              <div className="reflection__grid">
                <article>
                  <h3>O que e um componente no React?</h3>
                  <p>
                    E uma parte reutilizavel da interface que encapsula estrutura,
                    estilo e comportamento.
                  </p>
                </article>
                <article>
                  <h3>Por que usamos useState?</h3>
                  <p>
                    Para guardar dados que mudam na interface, como filtro,
                    busca, tema e lista de cards.
                  </p>
                </article>
                <article>
                  <h3>Layout fixo x responsivo</h3>
                  <p>
                    O layout fixo mantem medidas iguais em qualquer tela; o
                    responsivo adapta colunas, espacamentos e elementos ao
                    dispositivo.
                  </p>
                </article>
                <article>
                  <h3>Para que serve o @media?</h3>
                  <p>
                    Serve para aplicar regras CSS conforme a largura da tela,
                    permitindo ajustar o layout para tablet e celular.
                  </p>
                </article>
                <article>
                  <h3>Por que testar no celular?</h3>
                  <p>
                    Porque grande parte dos acessos acontece em telas pequenas e
                    a experiencia precisa continuar clara e utilizavel.
                  </p>
                </article>
              </div>
            </section>
          </section>
        </div>
      </section>
    </main>
  )
}

export default App
