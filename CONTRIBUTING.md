# Guia de Contribuição

Obrigado por se interessar em contribuir com o Twitter Clone! Este documento fornece diretrizes e instruções para contribuir com o projeto.

## Como Começar

1. Faça um Fork do projeto
2. Clone seu fork: `git clone https://github.com/seu-usuario/twitter-clone.git`
3. Crie uma branch para sua feature: `git checkout -b feature/minha-feature`
4. Faça suas alterações
5. Commit suas mudanças: `git commit -m 'Adiciona minha feature'`
6. Push para a branch: `git push origin feature/minha-feature`
7. Abra um Pull Request

## Código de Conduta

Seja respeitoso e inclusivo com todos os colaboradores.

## Padrões de Código

### Backend (Python/Django)

- Seguir PEP 8
- Usar type hints quando possível
- Escrever docstrings para funções/classes
- Manter 80 caracteres por linha

Exemplo:
```python
def obter_usuario_por_username(username: str) -> Optional[CustomUser]:
    """
    Obter um usuário pelo seu username.
    
    Args:
        username: O username do usuário
        
    Returns:
        CustomUser ou None se não encontrado
    """
    return CustomUser.objects.filter(username=username).first()
```

### Frontend (React/JavaScript)

- Usar functional components com hooks
- Criar componentes pequenos e reutilizáveis
- Usar camelCase para nomes de variáveis
- Adicionar comentários para lógica complexa

Exemplo:
```javascript
// Componente bem estruturado
const UserProfile = ({ userId }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchUser();
  }, [userId]);

  const fetchUser = async () => {
    try {
      const data = await userService.getUser(userId);
      setUser(data);
    } catch (error) {
      console.error('Erro ao carregar usuário:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <LoadingSpinner />;
  if (!user) return <ErrorMessage />;

  return <UserCard user={user} />;
};
```

## Tipos de Contribuições

### Bugs
Se encontrou um bug:
1. Verifique se já não foi reportado
2. Abra uma issue descrevendo:
   - O comportamento esperado
   - O comportamento atual
   - Passos para reproduzir
   - Seu ambiente (SO, versão do Python/Node)

### Features
Para sugerir uma feature:
1. Abra uma issue descrevendo a feature
2. Explique por que seria útil
3. Discuta a implementação proposta

### Melhorias
Sugestões de melhorias no código, documentação, etc. são bem-vindas!

## Testes

Antes de fazer um Pull Request:

### Backend
```bash
cd backend
python manage.py test
```

### Frontend
```bash
cd frontend
npm test
```

## Documentação

- Atualize o README.md se mudou comportamento
- Adicione comentários em código complexo
- Documente novas APIs no README

## Padrão de Commits

Use mensagens claras e descritivas:

```
git commit -m "Tipo: Descrição breve (50 caracteres)"

Descrição mais detalhada se necessário.
Explique por que a mudança foi feita.
```

### Tipos de Commits
- `feat`: Nova feature
- `fix`: Corrige um bug
- `docs`: Mudanças na documentação
- `style`: Alterações de formatação/estilo
- `refactor`: Refatoração de código
- `test`: Adiciona ou altera testes
- `chore`: Mudanças em dependências, build, etc.

Exemplo:
```
feat: Adiciona sistema de notificações

- Cria modelo de Notificação
- Implementa endpoints para listar notificações
- Adiciona componente de sino de notificações
```

## Revisão de Código

Todos os Pull Requests serão revisados. Feedback construtivo será fornecido.

## Questões?

Abra uma issue ou entre em contato com os mantenedores do projeto.

Obrigado por contribuir! 🎉
