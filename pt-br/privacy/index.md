---
title: "MeetWiki Política de Privacidade"
lang: pt-BR
---

[English](/) · [简体中文](/zh-hans/) · [繁體中文](/zh-hant/) · [日本語](/ja/) · [한국어](/ko/) · [Español](/es/) · [Português (Brasil)](/pt-br/) · [Français](/fr/)

[MeetWiki](/pt-br/) · [Suporte](/pt-br/support/) · [Política de Privacidade](/pt-br/privacy/) · [Termos de Uso](/pt-br/terms/)

# Política de Privacidade do MeetWiki

Data de vigência: 23 de dezembro de 2026
Desenvolvedor: Leon Liu
Contato: meetwiki.app@outlook.com

O MeetWiki é um app que grava reuniões no seu Mac, transcreve essas reuniões e as transforma em notas. Esta política explica qual conteúdo o MeetWiki processa e para onde ele vai.

## Em resumo

O MeetWiki não tem servidores próprios. Suas gravações, capturas, transcrições, notas e base de conhecimento ficam armazenadas no seu próprio Mac. O desenvolvedor não tem acesso a elas e não coleta análises de uso.
O **texto** das suas reuniões e notas só é enviado a um serviço de modelo de IA depois que você mesmo o configura e concorda com isso. As figuras dentro dos documentos que você importa também são enviadas a ele enquanto “Fazer o modelo ler figuras” estiver ativado.

## Conteúdo que o MeetWiki processa no seu Mac

| Conteúdo | Quando é criado | Onde fica armazenado |
|---|---|---|
| Gravações do microfone | Quando você começa a gravar uma reunião | A pasta de dados do app neste Mac |
| Áudio do sistema (o que os outros participantes falam em uma reunião online) | Quando você grava uma reunião online (ao gravar várias reuniões ao mesmo tempo, cada reunião grava o áudio do próprio app; uma reunião configurada para gravar todos os apps exclui os apps que as outras reuniões estão gravando) | Mesmo local |
| Capturas e, opcionalmente, uma gravação de tela | Quando as capturas programadas ou a gravação de tela estão ativadas | Mesmo local |
| Capturas da câmera (quadro branco, projetor) | Quando você escolhe uma câmera como fonte de captura | Mesmo local |
| Transcrições, resultados da identificação de falantes, texto reconhecido nas capturas | Durante e depois da gravação, gerados no dispositivo | Mesmo local |
| Notas, mapas mentais, tarefas, entradas da base de conhecimento | Depois que você gera as notas | Mesmo local |
| Áudio, vídeo, imagens, documentos e páginas da web que você importa | Quando você os importa | Mesmo local |
| Notas que você escreve e notas de voz que você dita pelo microfone (transcritas no dispositivo) | Quando você as escreve ou dita | Mesmo local (arquivos Markdown na pasta “Notes”) |
| Impressões vocais (usadas para reconhecer a mesma pessoa em reuniões futuras) | Quando você dá nome a um falante e escolhe lembrá-lo | Mesmo local |
| API keys de serviços de modelos de IA | Quando você as insere | O Acesso às Chaves deste Mac |

A conversão de fala em texto usa o reconhecimento de fala integrado ao macOS. A identificação de falantes usa modelos instalados com o app ou baixados para o seu Mac. Ambos rodam no dispositivo; as gravações nunca são enviadas.

Por padrão, a pasta de dados fica dentro do contêiner do próprio app; você pode movê-la para outra pasta em Ajustes. O conteúdo deixa de existir quando você apaga a pasta de dados ou desinstala o app.

## Conteúdo que sai do seu Mac

**Enviado ao serviço de modelo de IA que você configurou.** Quando você gera notas, mapas mentais, tarefas ou entradas da base de conhecimento, ou usa Perguntas, o MeetWiki envia o texto da reunião ao serviço de modelo configurado em Ajustes. Isso inclui:
a transcrição, o texto reconhecido em capturas e imagens (que pode incluir nomes de participantes exibidos na janela de um app de reunião), as anotações que você faz durante a reunião, o título, o local e os participantes da reunião, as notas existentes, as perguntas que você digita em Perguntas e os nomes das pastas do catálogo, das etiquetas e das entradas da base de conhecimento que já estão na sua biblioteca (para que o modelo reutilize os mesmos nomes; o conteúdo delas não é incluído).

As notas que você mesmo escreve são enviadas ao mesmo serviço de modelo nestes quatro casos:

- Quando você usa uma reescrita por IA (Aprimorar, Encurtar, Expandir, Traduzir Chinês ↔ Inglês): o texto selecionado ou a nota inteira, se nada estiver selecionado.
- Quando você faz uma pergunta sobre uma nota: o título e o texto completo da nota, os resumos das reuniões e documentos vinculados a ela e os nomes das entradas da base de conhecimento vinculadas (no caso de uma nota de reunião, também o resumo daquela reunião). Ao responder, o modelo também pode buscar e ler outras reuniões e documentos no seu Mac, assim como nas perguntas sobre reuniões.
- Quando você organiza uma nota: o título, a data e o texto dela, além das etiquetas já existentes na sua biblioteca e dos nomes, tipos e apelidos das entradas existentes da base de conhecimento.
- Depois que você termina de ditar uma nota de voz (“Corrigir com IA ao terminar”, ativado por padrão; você pode desativar durante o ditado, e nada é enviado quando está desativado): o texto reconhecido naquele ditado, junto com o seu vocabulário personalizado e os nomes das entradas da base de conhecimento, para que o modelo possa corrigir erros de reconhecimento.

O áudio em si e as imagens das suas notas nunca são enviados.
**As gravações, capturas, gravações de tela e fotos em si nunca são enviadas.**

Há uma exceção: as figuras dentro dos documentos que você importa (páginas da web e documentos). Enquanto “Fazer o modelo ler figuras ao organizar documentos” estiver ativado (vem ativado por padrão e pode ser desativado em Ajustes > Geral) e o seu modelo for compatível com imagens,
o MeetWiki envia as figuras daquele documento (até 8 por documento) ao mesmo serviço de modelo para que ele descreva em texto a estrutura de diagramas de topologia, diagramas de arquitetura e fluxogramas. As capturas de reuniões e as fotos que você importa não são incluídas.
Para verificar se um modelo é compatível com imagens, o MeetWiki envia uma pequena imagem de teste integrada que não contém nenhum conteúdo seu.

- Antes de enviar conteúdo a um serviço pela primeira vez, o MeetWiki explica isso e pede o seu consentimento. Você pode retirá-lo em Ajustes > Sobre e Privacidade.
- O conteúdo é tratado pelo provedor que você escolheu, de acordo com a política de privacidade e os termos dele. O desenvolvedor do MeetWiki não recebe nem vê esse conteúdo e não armazena a sua API key.
- Se você usar um modelo que roda no seu Mac (por exemplo, o Ollama), o texto também não sai do seu Mac.

**Download de arquivos de modelo.** Os modelos de identificação de falantes são instalados com o app. Somente se um arquivo de modelo estiver faltando ou danificado, o app o baixa novamente de um site de hospedagem de modelos. Isso apenas baixa arquivos e não envia nenhum conteúdo seu; como qualquer site, o servidor vê o seu endereço de rede.

**Abertura de páginas da web importadas.** Quando você importa um arquivo de página da web, o MeetWiki a exibe em segundo plano para ler o conteúdo, como um navegador faria, e a página pode carregar da internet as imagens e scripts que ela referencia. Nenhuma informação de login é usada e nenhum dado de navegação é guardado.

**Calendário e localização.** Com a sua permissão, o MeetWiki lê os próximos eventos do calendário do sistema para listar as suas reuniões e preencher o título e os participantes (somente leitura). A localização é usada apenas para identificar reuniões presenciais com o nome de um lugar; só o nome do lugar é salvo. Ambos são opcionais e nenhum deles é enviado ao desenvolvedor. O nome do lugar e os participantes fazem parte das informações da reunião e são enviados junto com o texto da reunião ao serviço de modelo configurado quando você gera notas.

## O que o MeetWiki não faz

- Não coleta nem envia análises de uso ou relatórios de falhas, e não contém anúncios nem código de rastreamento de terceiros.
- Não exige conta.
- Não usa o seu conteúdo para treinar modelos. Se o provedor de modelo escolhido faz isso ou não, é definido pelos termos desse provedor.

## Gravar outras pessoas

O MeetWiki lembra você antes de a gravação começar. Quando você grava várias reuniões ao mesmo tempo (Clone de reunião: até três, sendo que uma pode ser presencial), o lembrete aparece de novo antes de cada reunião adicional começar (a menos que você tenha escolhido não mostrá-lo novamente). Enquanto várias reuniões são gravadas, as que você não está ouvindo ficam sem som no MeetWiki, mas continuam sendo gravadas e transcritas, e a barra de menus e a janela listam todas as reuniões em gravação. Se ninguém falar por muito tempo, o MeetWiki avisa você e depois encerra a gravação automaticamente. Antes de gravar o que outras pessoas dizem, avise-as e obtenha o consentimento delas. As leis sobre gravação variam conforme a jurisdição, e você é responsável por garantir que tem permissão para gravar.

## Compras dentro do app

As compras são processadas pela Apple. O MeetWiki nunca recebe os seus dados de pagamento; ele só fica sabendo pelo sistema se uma compra é válida.

## Crianças

O MeetWiki não é direcionado a crianças menores de 13 anos.

## Alterações nesta política

Se a política mudar de forma relevante, a mudança será descrita nas notas de versão do app e nesta página, e a data de vigência será atualizada.

## Contato

Dúvidas sobre esta política: meetwiki.app@outlook.com

Para a versão para iPhone e iPad, consulte a [página em inglês](/privacy/).
