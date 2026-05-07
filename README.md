# Mapa da Atividade Física dos Açores

Primeira versão funcional, simples e responsiva, centrada numa consulta geográfica do Arquipélago dos Açores.

## Como abrir

Abra `index.html` no navegador. A aplicação não depende de servidor para esta versão demonstrativa.

## Incluído nesta versão

- Consulta pública por arquipélago, ilha, concelho e freguesia.
- Todas as freguesias dos Açores incluídas na estrutura geográfica; o Corvo surge como `Sem freguesia`, por não ter freguesias administrativas.
- Lista lateral dos pontos visíveis.
- Filtros por ilha, concelho, freguesia, tipo, atividade, faixa etária, acessibilidade e gratuitidade.
- Lista e ficha de ponto com resumo, morada, horário, telefone quando existe, idades/faixas etárias, descontos, contactos, atividades, acessibilidade e ligação para direções.
- Formulário de sugestão de novo ponto, com seleção padronizada de atividades e faixas etárias, horário estruturado por listas de horas e campo livre para descontos.
- Imagem pública opcional nas sugestões, usada na ficha do ponto após validação do gestor.
- Consulta com cartões visuais para ilhas, concelhos e freguesias, miniaturas nos pontos e ficha centrada no ecrã.
- Formulário de denúncia, mantendo o ponto no mapa e marcando-o internamente como denunciado.
- Área de gestão demonstrativa com autenticação local, dashboard, edição de campos dos pontos, seleção padronizada de atividades e faixas etárias, validação de sugestões, resolução de denúncias, alteração de estado e exportação CSV.
- Gestão de denúncias com email pré-preenchido para pedir confirmação, eliminação de denúncia não confirmada e desativação do ponto quando a denúncia for confirmada.
- Cupão imprimível/guardável em PDF para pontos aderentes a desconto, com percentagens estruturadas entre 5% e 30%.
- Separador de confirmação anual com alertas por prazo, email pré-preenchido ao responsável e ação para marcar dados como confirmados na data atual.
- Simulação de emails automáticos em `localStorage`.

## Próximos passos técnicos

- Trocar `localStorage` por uma API com base de dados.
- Integrar autenticação real para gestores.
- Ligar email transacional, por exemplo Resend, SendGrid ou Mailgun.
- Se voltar a ser necessário, importar GeoJSON oficial para limites administrativos de ilhas, concelhos e freguesias.
- Adicionar captcha nos formulários públicos.
- Implementar tarefas agendadas para confirmação anual, lembretes e inativação automática.
