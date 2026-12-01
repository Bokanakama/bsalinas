# QR Code de entrada

## Regra

O QR Code de entrada deve ter contraste preto sobre branco e uma margem clara livre, independentemente das cores da cidade, e abrir a sala que está na TV.

## Locais verificados

- Busca em todo `src` por QRCode, qrcode, QR Code e joinUrl: somente a página mestre gera QR de entrada. Salinas tem uma instrução textual, não outro gerador.
- Código da página mestre: Salinas, Boró, Selva e Esquecidos compartilham o mesmo QR e o endereço `${origin}/jogar/${code}`. Nenhum acesso ou endereço foi alterado.
- CSS global e tema Esquecidos: o antigo contêiner herdava o fundo escuro da cidade e não havia margem de quatro módulos no QR. Agora o contêiner usa tokens específicos preto/branco e o SVG tem margem de quatro módulos e correção de erros M.
- Não há geração de QR em funções de banco ou tarefas de fundo na implementação encontrada; não foi necessária alteração de dados ou permissões.

## Resultado

- O QR anterior foi decodificado em captura perfeita, mas não possuía margem interna de leitura; isso pode prejudicar câmeras reais.
- Nos quatro mapas, o QR corrigido foi decodificado por jsQR em captura original e em imagem reduzida a 140×140 com desfoque de 0,3 px.
- Em cada cidade, um celular de teste abriu o endereço decodificado, entrou como “Teste QR” e sua entrada apareceu na TV.
- Captura dos Esquecidos confirma fundo branco e margem clara, sem alterar as dimensões do QR ou a geometria do tabuleiro.
- Nove testes de acesso e rotas passaram; observabilidade registrou build OK.
- Câmeras físicas, distância à TV, reflexos e iluminação ambiente não foram testados. Nada foi publicado.