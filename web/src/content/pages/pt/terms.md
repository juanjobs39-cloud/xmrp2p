---
key: terms
lang: pt
title: Termos de uso
description: "Condições para usar o MoneroP2P: swaps sem custódia, exchange instantânea com a garantia MoneroP2P, P2P Fiat, taxas e responsabilidades."
updated: 2026-12-01
---

**Resumo:** o MoneroP2P oferece três serviços: swaps atômicos sem custódia, uma exchange instantânea com exchanges parceiras via Trocador e o mercado P2P Fiat. As trocas instantâneas têm a **Garantia MoneroP2P**: se você não receber o que comprou e a exchange não reembolsar, devolvemos o que você enviou. Você é responsável pelas suas chaves, pelos seus endereços e por cumprir as leis do seu país. Em caso de divergência, prevalece a versão em inglês.

## O serviço

- **Swaps atômicos (USDT ↔ XMR).** Interface web e software de código aberto para trocar com contrapartes independentes (makers). Não somos parte da troca, não custodiamos fundos e não podemos reverter transações.
- **Exchange instantânea (cripto ↔ XMR).** Pedimos cotações a exchanges parceiras pelo Trocador e criamos a troca para você. A exchange escolhida recebe seu depósito e envia as moedas; por alguns minutos ela guarda os fundos, não o MoneroP2P.
- **P2P Fiat (fiat.monerop2p.app).** Mercado entre pessoas para comprar e vender XMR com dinheiro local. Cada ordem usa um escrow multisig 2 de 3 do Monero com um árbitro operado pelo MoneroP2P. O pagamento em dinheiro acontece fora da plataforma. Não há limite por ordem: cada anúncio define seu mínimo e máximo. O anúncio oficial do MoneroP2P nesse mercado usa a exchange instantânea.

## Estado de testes

Os swaps atômicos funcionam com dinheiro real na Arbitrum One (USDT) e no Monero, com máximo de 100 USDT por swap imposto pelo contrato. Há também um modo de prática em redes de teste (testnet); os tokens de teste não têm valor. O contrato foi verificado com ferramentas automáticas (Halmos, Aderyn, Slither), mas não tem auditoria externa.

<a id="guarantee"></a>

## Garantia MoneroP2P

**O que cobre.** As trocas instantâneas criadas na exchange de monerop2p.app e no anúncio oficial do MoneroP2P no P2P Fiat.

**Quando se aplica.** Se você enviou o depósito como a troca indicava, não recebeu o que comprou e a exchange não reembolsou, o MoneroP2P devolve o que você enviou. Não há valor máximo. Pagamos na mesma moeda enviada ou no equivalente em outra moeda combinada com você, para um endereço seu.

**Como reclamar.**

1. Escreva para nós em até **30 dias** após a criação da troca, pelo [suporte no Telegram](https://t.me/MoneroP2PFiatBot?start=support) (comando /support).
2. Inclua o **ID da troca** e, se tiver, o hash do seu depósito.
3. Primeiro tratamos o caso com a exchange e com o Trocador. Se a exchange não entregar nem reembolsar, nós pagamos.

**O que não cobre.**

- Um endereço de destino ou de reembolso digitado errado por você.
- Depósitos em outra moeda ou rede, enviados após o vencimento ou com valor diferente, quando a exchange não pode devolvê-los por esse motivo.
- Fundos retidos enquanto a exchange mantiver uma revisão própria aberta (por exemplo, de compliance). Esperamos que termine; se no fim não entregar nem reembolsar, a garantia se aplica.
- Fundos de origem ilícita, pessoas ou endereços sancionados ou tentativas de abuso.
- Swaps atômicos e ordens P2P entre usuários, que são protegidos pelo contrato ou pelo escrow e apelação, não por esta garantia.

## Dados das trocas instantâneas

As exchanges listadas no Trocador exigem que, ao criar uma troca, guardemos seu endereço IP, idioma e dados do navegador ligados ao ID da troca. Os detalhes estão na [política de privacidade](/pt/privacy/).

## Suas responsabilidades

- Guardar seu arquivo de recuperação e a senha.
- Verificar os endereços que você informa.
- Agir dentro dos prazos do contrato, da troca ou da ordem.
- Cumprir as leis do seu país, incluindo as fiscais e de controle cambial.
- Não usar o serviço para atividades ilícitas.

## Taxas

- **Swaps atômicos:** o contrato cobra uma taxa percentual em cada swap concluído, com teto de 1 % fixado no código.
- **Exchange instantânea:** a cotação já inclui a taxa da exchange e uma margem de 1 % para o MoneroP2P. O valor que você vê é o que recebe (aproximado se a taxa for flutuante).
- As redes também cobram suas próprias taxas.

## Sem outras garantias

Exceto pela Garantia MoneroP2P acima, o software é fornecido "como está", sem garantias de qualquer tipo. Pode conter erros. Os preços são definidos por makers, anunciantes ou exchanges e podem mudar.

## Limitação de responsabilidade

Exceto pela Garantia MoneroP2P, e na medida permitida por lei, não respondemos por perdas decorrentes do uso do software, erros do usuário, prazos perdidos, congelamento de fundos pelo emissor do USDT, falhas de redes ou nós, nem por atos de makers, anunciantes ou outros terceiros.

## Restrições regionais

Podemos bloquear o acesso a partir de certos países por motivos legais.

## Alterações

Podemos atualizar estes termos. A data de "Última atualização" mostra a versão em vigor. Uma alteração nunca reduz a garantia de uma troca criada antes dela.

## Contato

[Suporte no Telegram](https://t.me/MoneroP2PFiatBot?start=support) ou a [página de contato](/pt/contact/).
