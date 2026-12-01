# 14 — Login e sessão

## Behavior
O protótipo inicia na página de login. Ao focar o campo de login, abre uma lista de usuários para seleção (Ana Souza — funcionário, Carla Mendes — gestor). Ao selecionar um usuário, os campos de login e senha são preenchidos automaticamente (mock). Ao confirmar o login, o usuário entra na home com a foto e o nome no canto direito da nav bar. Ao clicar na foto/nome, abre um dropdown com a opção "Sair", que leva de volta à página de login.

## Inputs / outputs
- Inputs: seleção de usuário na lista de login; confirmação de login; clique na foto/nome; clique em "Sair".
- Outputs: sessão mockada (perfil + usuário); navegação entre login e home.

## Edge cases
- Login sem seleção: impedir confirmação.
- Sessão expirada/sair: voltar à página de login e limpar a sessão.
- Usuário não selecionado: lista de usuários permanece visível ao focar o campo de login.

## Related views
- `specs/02-views/login.md`

## Related components
- `specs/05-components/nav-bar.md`
- `specs/05-components/formulario.md`

## Related tasks
- `specs/03-tasks/0.1.0/13-view-login.md`

## Acceptance Criteria

- [x] Spec updated
- [x] Implementation
- [ ] Unit tests
- [ ] Integration tests
- [ ] Tests pass (`n/a (protótipo mockado, sem testes formais)`, `npx tsc --noEmit`)
- [ ] No regressions
