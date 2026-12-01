import { useState } from 'react'
import { usuarios, type Usuario } from '../data/mock'
import Formulario from '../components/Formulario'

interface Props {
  onEntrar: (u: Usuario) => void
}

export default function LoginView({ onEntrar }: Props) {
  const [login, setLogin] = useState('')
  const [senha, setSenha] = useState('')
  const [listaAberta, setListaAberta] = useState(false)
  const [selecionado, setSelecionado] = useState<Usuario | null>(null)

  const selecionar = (u: Usuario) => {
    setSelecionado(u)
    setLogin(u.login)
    setSenha(u.senha)
    setListaAberta(false)
  }

  return (
    <div className="login-page">
      <div className="login-card">
        <h1>Auto Brain</h1>
        <p className="login-subtitle">Baixa fidelidade — demonstração</p>
        <Formulario onSubmit={() => selecionado && onEntrar(selecionado)}>
        <label>Login</label>
        <div className="login-field">
          <input
            type="text"
            value={login}
            onChange={(e) => setLogin(e.target.value)}
            onFocus={() => setListaAberta(true)}
            placeholder="Digite seu login"
            autoComplete="off"
          />
          {listaAberta && (
            <ul className="login-list">
              {usuarios.map((u) => (
                <li key={u.id} onMouseDown={() => selecionar(u)}>
                  <span className="avatar">{u.iniciais}</span>
                  <span>{u.nome}</span>
                  <span className="badge">{u.perfil}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
        <label>Senha</label>
        <input type="password" value={senha} onChange={(e) => setSenha(e.target.value)} placeholder="••••••••" />
        <button className="btn" disabled={!selecionado} type="submit">Entrar</button>
        </Formulario>
      </div>
    </div>
  )
}
