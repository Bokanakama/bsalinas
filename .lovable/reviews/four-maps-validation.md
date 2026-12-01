# Validação das melhorias nos quatro mapas

## Verificado

- 164 testes passaram em 20 arquivos, incluindo regras das cidades, acesso às salas, sincronização e bloqueio de ações duplicadas.
- Salinas, Cidade Boró, Selva dos Tambores e Cidade dos Esquecidos: sala criada pela página de cada cidade, dois jogadores reais de teste entraram pelo celular e o mestre iniciou a partida.
- TV em 1280×800 e carteiras em 390×844, sem erros JavaScript capturados ou rolagem horizontal nas carteiras.
- Envio de dados com atraso simulado de 1,2 segundo: indicador “Enviando…” visível e botão desabilitado. Dois cliques adicionais no botão desabilitado não dispararam nova jogada; Selva e Esquecidos tiveram exatamente uma submissão de roll capturada.
- Boró: compra de Mercadão confirmada no saldo, no acontecimento da partida e em “Seus bairros”.
- Nos quatro mapas, desligar a internet do celular exibiu “Sem conexão · aguardando a internet”; religar restaurou “Conectado” e preservou a carteira de Marina.
- Capturas confirmam novidades recolhidas, nomes legíveis na faixa de ruas, estado de envio na carteira de Salinas, tabuleiro da Selva e alerta offline dos Esquecidos.
- Metadados próprios presentes em todas as páginas de conteúdo. Capas de Boró, Selva e Esquecidos têm imagens sociais correspondentes.
- O texto do TS2339 informado não aparece em src; o projeto não possui src/App.tsx. Não foi criada uma propriedade artificial em Window para silenciar essa mensagem.

## Limites

- Foram testados abertura, início de partida, jogada, uma compra e reconexão; não partidas completas até vitória em cada mapa.
- Testes de regras cobrem crises e mecânicas, mas esta sessão não percorreu naturalmente a segunda e a quarta volta dos Esquecidos.
- A queda de conexão foi simulada no navegador; não houve teste em dispositivo físico nem medição de áudio ouvido ou vibração sentida.
- Os registros de observabilidade não estavam disponíveis nesta sessão. A verificação executável foi feita com testes e navegador, sem rodar build manual.
- Nada foi publicado.