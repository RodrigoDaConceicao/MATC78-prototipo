export interface Modulo {
  id: string
  titulo: string
  status: 'rascunho' | 'publicado'
  versao: string
  objetivos: string[]
  criterios: string[]
  atividades: Atividade[]
}

export interface Atividade {
  id: string
  titulo: string
  tipo: 'decisao' | 'erros' | 'ordenacao' | 'questionario'
  status: 'pendente' | 'em-andamento' | 'concluida'
  enunciado: string
  alternativas: string[]
  respostaCorreta: number
  feedback: string
}

export interface Trilha {
  id: string
  nome: string
  prazo: string
  status: 'atribuida' | 'rascunho'
  modulos: string[]
}

export interface Funcionario {
  id: string
  nome: string
  cargo: string
  trilhaId: string
  progresso: number
  status: 'em-andamento' | 'concluido' | 'atrasado'
}

export const modulos: Modulo[] = [
  {
    id: 'm1',
    titulo: 'Conhecendo a empresa',
    status: 'publicado',
    versao: '1.0',
    objetivos: ['Entender a cultura e os valores da empresa', 'Conhecer os canais de apoio'],
    criterios: ['Concluir todas as atividades obrigatórias'],
    atividades: [
      {
        id: 'a1',
        titulo: 'Atitudes coerentes com os valores',
        tipo: 'decisao',
        status: 'concluida',
        enunciado: 'Um colega novo chega à equipe e ninguém se apresenta. Como você reage?',
        alternativas: ['Ignorar e seguir com seu trabalho', 'Apresentar-se e acolher o colega', 'Esperar que o gestor apresente'],
        respostaCorreta: 1,
        feedback: 'Acolher o colega novo é coerente com os valores de inclusão da empresa.',
      },
    ],
  },
  {
    id: 'm2',
    titulo: 'Diversidade e inclusão',
    status: 'publicado',
    versao: '1.0',
    objetivos: ['Reconhecer preconceitos e discriminação', 'Agir com respeito em situações do cotidiano'],
    criterios: ['Concluir todas as atividades obrigatórias'],
    atividades: [
      {
        id: 'a2',
        titulo: 'Piada discriminatória',
        tipo: 'decisao',
        status: 'em-andamento',
        enunciado: 'Durante uma reunião, um colega faz uma piada depreciativa sobre o sotaque de outra pessoa. Como você age?',
        alternativas: ['Repetir a piada para não parecer diferente', 'Intervir com respeito e apoiar o colega afetado', 'Mudar de assunto'],
        respostaCorreta: 1,
        feedback: 'Intervir com respeito e apoiar o colega afetado favorece uma convivência respeitosa.',
      },
    ],
  },
  {
    id: 'm3',
    titulo: 'Ética e responsabilidades',
    status: 'rascunho',
    versao: '0.1',
    objetivos: ['Entender conduta profissional e privacidade'],
    criterios: ['Concluir todas as atividades obrigatórias'],
    atividades: [],
  },
]

export const trilha: Trilha = {
  id: 't1',
  nome: 'Integração — Atendimento',
  prazo: '2026-12-15',
  status: 'atribuida',
  modulos: ['m1', 'm2', 'm3'],
}

export const funcionario: Funcionario = {
  id: 'f1',
  nome: 'Ana Souza',
  cargo: 'Atendimento',
  trilhaId: 't1',
  progresso: 33,
  status: 'em-andamento',
}

export const funcionarios: Funcionario[] = [
  funcionario,
  { id: 'f2', nome: 'Bruno Lima', cargo: 'Atendimento', trilhaId: 't1', progresso: 66, status: 'em-andamento' },
  { id: 'f3', nome: 'Carla Mendes', cargo: 'Suporte', trilhaId: 't1', progresso: 100, status: 'concluido' },
  { id: 'f4', nome: 'Diego Rocha', cargo: 'Suporte', trilhaId: 't1', progresso: 10, status: 'atrasado' },
]

export const trilhas: Trilha[] = [
  trilha,
  { id: 't2', nome: 'Integração — Suporte', prazo: '2026-12-20', status: 'atribuida', modulos: ['m1', 'm2'] },
]

export interface Usuario {
  id: string
  nome: string
  perfil: 'funcionario' | 'gestor'
  login: string
  senha: string
  iniciais: string
}

export const usuarios: Usuario[] = [
  { id: 'u1', nome: 'Ana Souza', perfil: 'funcionario', login: 'ana.souza', senha: '••••••••', iniciais: 'AS' },
  { id: 'u2', nome: 'Carla Mendes', perfil: 'gestor', login: 'carla.mendes', senha: '••••••••', iniciais: 'CM' },
]
