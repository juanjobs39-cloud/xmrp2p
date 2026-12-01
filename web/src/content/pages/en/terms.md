---
key: terms
lang: en
title: Terms of use
description: "Conditions for using MoneroP2P: non-custodial swaps, instant exchange with the MoneroP2P guarantee, P2P Fiat, fees and responsibilities."
updated: 2026-12-01
---

**Summary:** MoneroP2P offers three services: non-custodial atomic swaps, an instant exchange with partner exchanges via Trocador, and the P2P Fiat market. Instant swaps carry the **MoneroP2P Guarantee**: if you don't receive what you bought and the exchange doesn't refund you, we pay back what you sent. You are responsible for your keys, your addresses and complying with your country's laws.

## The service

- **Atomic swaps (USDT ↔ XMR).** A web interface and open-source software to trade with independent counterparties (makers). We are not a party to the trade, we do not hold funds and we cannot reverse transactions.
- **Instant exchange (crypto ↔ XMR).** We request quotes from partner exchanges through Trocador and create the swap for you. The exchange you pick receives your deposit and sends the coins; for a few minutes it holds the funds, not MoneroP2P.
- **P2P Fiat (fiat.monerop2p.app).** A person-to-person market to buy and sell XMR with local money. Each order uses a 2-of-3 Monero multisig escrow with an arbiter operated by MoneroP2P. The money payment happens outside the platform. There is no cap per order: each ad sets its own minimum and maximum. MoneroP2P's official listing on that market uses the instant exchange.

## Testing status

Atomic swaps run with real money on Arbitrum One (USDT) and Monero, with a maximum of 100 USDT per swap enforced by the contract. A practice mode on test networks (testnet) is also available; test tokens have no value. The contract has been verified with automated tools (Halmos, Aderyn, Slither) but has not had an external audit.

<a id="guarantee"></a>

## MoneroP2P Guarantee

**What it covers.** Instant swaps created on the monerop2p.app exchange and on MoneroP2P's official listing in P2P Fiat.

**When it applies.** If you sent the deposit as the swap instructed, you did not receive what you bought and the exchange did not refund you, MoneroP2P pays back what you sent. There is no maximum amount. We pay in the coin you sent, or its equivalent in another coin we agree on with you, to an address of yours.

**How to claim.**

1. Write to us within **30 days** of creating the swap, through [Telegram support](https://t.me/MoneroP2PFiatBot?start=support) (the /support command).
2. Include the **swap ID** and, if you have it, the hash of your deposit.
3. We first work the case with the exchange and with Trocador. If the exchange neither delivers nor refunds, we pay you.

**What it does not cover.**

- A destination or refund address that you typed wrong.
- Deposits in another coin or network, sent after the deadline or for a different amount, when the exchange cannot return them for that reason.
- Funds held while the exchange has its own review open (for example, a compliance check). We wait for it to end; if the exchange then neither delivers nor refunds, the guarantee applies.
- Funds of illicit origin, sanctioned people or addresses, or abuse attempts.
- Atomic swaps and person-to-person P2P orders, which are protected by their contract or their escrow and appeal, not by this guarantee.

## Instant-swap data

The exchanges listed on Trocador require that, when a swap is created, we store your IP address, language and browser details linked to the swap ID. Details are in the [privacy policy](/en/privacy/).

## Your responsibilities

- Keep your recovery file and its password safe.
- Check the addresses you enter.
- Act within the deadlines of the contract, the swap or the order.
- Comply with your country's laws, including tax and currency-control rules.
- Not use the service for unlawful activities.

## Fees

- **Atomic swaps:** the contract charges a percentage fee on each completed swap, capped at 1% in the code.
- **Instant exchange:** the quote already includes the exchange's fee and a 1% margin for MoneroP2P. The amount you see is the amount you get (approximate on a floating rate).
- Networks charge their own fees too.

## No other warranties

Except for the MoneroP2P Guarantee above, the software is provided "as is", without warranties of any kind. It may contain bugs. Prices are set by makers, advertisers or exchanges and can change.

## Limitation of liability

Except for the MoneroP2P Guarantee, and to the extent permitted by law, we are not liable for losses arising from use of the software, user error, missed deadlines, fund freezes by the USDT issuer, network or node failures, or acts of makers, advertisers or other third parties.

## Regional restrictions

We may block access from certain countries for legal reasons.

## Changes

We may update these terms. The "Last updated" date shows the version in force. A change never reduces the guarantee of a swap created before it.

## Contact

[Telegram support](https://t.me/MoneroP2PFiatBot?start=support) or the [contact page](/en/contact/).
