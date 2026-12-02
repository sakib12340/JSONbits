---
locale: pt
title: "FAQ de JSON: perguntas frequentes | JSON Bits"
description: "Respostas sobre JSON: o que é, como criar e abrir arquivos, o que significa {} e como o JSON Bits mantém seus dados locais sem enviá-los, com segurança."
faq:
  - q: "O que é JSON e por que é usado?"
    a: "JSON significa JavaScript Object Notation. É um formato de texto compacto para representar dados como objetos, arrays, strings, números, booleanos e null. É usado porque é fácil de ler para pessoas e fácil de gerar para programas, por isso aparece em APIs, arquivos de configuração, logs e dados trocados entre serviços."
  - q: "Como crio um arquivo JSON?"
    a: "Crie um arquivo de texto e salve-o com a extensão .json. Escreva um objeto ou um array como valor principal, use aspas duplas para nomes e strings, separe os membros com vírgulas e não adicione comentários nem vírgulas finais. Depois você pode colá-lo no Validador JSON para conferir."
  - q: "O que é um arquivo JSON?"
    a: "Um arquivo JSON é um arquivo de texto cujo conteúdo segue a sintaxe JSON. Costuma terminar em .json e pode conter um objeto, um array ou um único valor. Apesar do nome, não é código executável e não se limita a JavaScript; quase qualquer linguagem consegue lê-lo e escrevê-lo."
  - q: "O que é o formato JSON?"
    a: "O formato JSON é definido pela RFC 8259 e pela ECMA-404: os dados são escritos como objetos, arrays e valores; chaves e strings usam aspas duplas; números, true, false e null ficam sem aspas; e espaços entre tokens são permitidos. Um documento que segue essas regras é um JSON válido."
  - q: "Qual é a sintaxe do JSON?"
    a: "A sintaxe JSON usa chaves para objetos, colchetes para arrays, dois pontos entre chave e valor e vírgulas entre os membros. Chaves e strings devem ficar entre aspas duplas. JSON não aceita comentários, vírgulas finais, strings com aspas simples nem chaves sem aspas."
  - q: "O que significa {} em JSON?"
    a: "Um par de chaves vazio significa um objeto vazio: um objeto sem pares chave-valor. Chaves com conteúdo, como {\"name\": \"Ada\"}, descrevem um objeto. Colchetes descrevem um array, então [] é um array vazio."
  - q: "Como abro um arquivo JSON?"
    a: "Abra o arquivo .json em qualquer editor de texto, editor de código ou no Visualizador JSON do JSON Bits. Para explorar a estrutura em vez de ler linhas de texto, cole ou arraste o arquivo para o visualizador e expanda a árvore. Para verificar se é válido, use primeiro o Validador JSON."
  - q: "Para que serve um visualizador JSON?"
    a: "Um visualizador JSON transforma o texto em uma árvore expansível para explorar objetos e arrays aninhados, ver tipos e contagens de filhos, buscar chaves, copiar caminhos e ler um documento grande sem percorrer milhares de linhas."
  - q: "O JSON Bits envia meu JSON para algum lugar?"
    a: "Não. Todas as ferramentas funcionam dentro da aba do navegador. Os arquivos são lidos localmente com a API de arquivos, processados em um Web Worker e nunca enviados a um servidor. O site não tem endpoint de envio, nem analytics, nem anúncios, e sua política de segurança proíbe conexões de saída."
  - q: "O que o JSON Bits armazena no meu dispositivo?"
    a: "Apenas duas preferências: o tema escolhido e a última indentação usada. O botão Enviar para guarda o documento por pouco tempo no sessionStorage para que a próxima ferramenta o leia uma vez e o apague. O conteúdo nunca é gravado em localStorage, IndexedDB ou cookies."
  - q: "Que tamanho de arquivo posso processar?"
    a: "Entradas com menos de 1 MB são processadas enquanto você digita. Arquivos maiores usam um botão com progresso, e os que passam de 4 MB mostram um painel para arquivos grandes. Acima de 50 MB aparece um aviso, e o processo para em 100 MB para manter a aba ágil."
  - q: "A formatação altera números grandes?"
    a: "Não. O formatador e o minificador trabalham com tokens e preservam o texto original do número. Um inteiro de 64 bits como 9007199254740993 e um decimal de alta precisão como 4.999999999999999 não são arredondados."
  - q: "O decodificador JWT verifica a assinatura?"
    a: "Não. Ele apenas decodifica o cabeçalho e o payload em base64url para você ler as claims e a expiração. Ele avisa sobre alg none, assinatura ausente e token expirado, mas decodificar não prova que o token é autêntico."
  - q: "Há anúncios ou rastreadores no JSON Bits?"
    a: "Não. O site não tem anúncios, analytics, rastreadores, scripts de terceiros, fontes externas nem pixels de rastreamento. Todos os recursos vêm da mesma origem, e a política de privacidade explica o que acontece localmente e quais metadados de requisição a hospedagem pode registrar."
---

JSON é o formato de texto por trás de quase todas as respostas de APIs modernas. Se você já copiou uma resposta do navegador, editou um arquivo de configuração ou expandiu uma árvore em uma ferramenta de desenvolvimento, já encontrou JSON. Esta página responde às perguntas mais comuns e explica como elas se aplicam ao JSON Bits.

## Uma ideia rápida

Um documento JSON é feito de valores. Um valor pode ser um objeto, um array, uma string, um número, `true`, `false` ou `null`. Um objeto é um conjunto de valores nomeados entre chaves. Um array é uma lista ordenada entre colchetes. Todo o resto é um valor único. Com essas três formas, a maior parte do JSON fica fácil de ler.

Espaços não fazem parte do significado. Quebras de linha e indentação ajudam as pessoas, mas um minificador pode removê-las sem alterar os dados. É por isso que um documento formatado e sua versão compacta são equivalentes. JSON não aceita comentários: se precisar explicar um campo, faça isso fora do arquivo ou em outro documento.

## Onde o JSON aparece

APIs usam JSON porque ele corresponde às estruturas de dados que a maioria das linguagens já tem. Arquivos de configuração usam JSON porque ele é legível sem um analisador especial. Logs e pipelines de streaming costumam usar JSON Lines, em que cada linha é um valor JSON independente. O JSON Bits tem ferramentas dedicadas a JSON Lines e conversores para CSV, YAML e XML.

## Como isso se aplica ao JSON Bits

Cada página de ferramenta tem suas próprias perguntas frequentes para aquele uso específico. Esta página é o ponto de partida para perguntas gerais sobre JSON e sobre a privacidade do site. Se precisar corrigir um erro concreto, os guias em Aprender cobrem problemas comuns como um token inesperado, precisão de números e a conversão de JSON para CSV.

## Uma observação sobre precisão

JSON válido é rigoroso: uma vírgula mal colocada ou um comentário a mais tornam todo o documento inválido. O JSON Bits informa linha, coluna e uma dica clara em vez de um erro genérico, e a ferramenta de reparo pode corrigir erros comuns como vírgulas finais, aspas simples, aspas tipográficas, chaves sem aspas, comentários e literais Python. Revise a alteração antes de aceitá-la: uma correção pode estar tecnicamente certa e ainda assim não dizer o que você queria.
