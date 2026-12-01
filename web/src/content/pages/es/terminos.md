---
key: terms
lang: es
title: Términos de uso
description: "Condiciones para usar MoneroP2P: swaps sin custodia, exchange instantáneo con garantía MoneroP2P, P2P Fiat, comisiones y responsabilidades."
updated: 2026-12-01
---

**Resumen:** MoneroP2P ofrece tres servicios: swaps atómicos sin custodia, un exchange instantáneo con exchanges asociados vía Trocador y el mercado P2P Fiat. Los intercambios instantáneos tienen la **Garantía MoneroP2P**: si no recibes lo que compraste y el exchange no te reembolsa, te devolvemos lo que enviaste. Eres responsable de tus llaves, de tus direcciones y de cumplir las leyes de tu país. Si hay diferencias entre traducciones, prevalece la versión en inglés.

## Qué es el servicio

- **Swaps atómicos (USDT ↔ XMR).** Interfaz web y software de código abierto para intercambiar con contrapartes independientes (makers). No somos parte del intercambio, no custodiamos fondos y no podemos revertir transacciones.
- **Exchange instantáneo (cripto ↔ XMR).** Pedimos cotizaciones a exchanges asociados a través de Trocador y creamos el intercambio por ti. El exchange que elijas recibe tu depósito y envía las monedas; durante unos minutos él tiene los fondos, no MoneroP2P.
- **P2P Fiat (fiat.monerop2p.app).** Mercado entre personas para comprar y vender XMR con dinero local. Cada orden usa un escrow multifirma 2 de 3 de Monero con un árbitro que opera MoneroP2P. El pago en dinero ocurre fuera de la plataforma. No hay tope por orden: cada anuncio pone su mínimo y máximo. El anuncio oficial de MoneroP2P en ese mercado usa el exchange instantáneo.

## Estado de pruebas

Los swaps atómicos funcionan con dinero real en Arbitrum One (USDT) y Monero, con un máximo de 100 USDT por swap que impone el contrato. También hay un modo de práctica en redes de prueba (testnet); los tokens de prueba no tienen valor. El contrato fue verificado con herramientas automáticas (Halmos, Aderyn, Slither) pero no tiene una auditoría externa.

<a id="guarantee"></a>

## Garantía MoneroP2P

**Qué cubre.** Los intercambios instantáneos creados en el exchange de monerop2p.app y en el anuncio oficial de MoneroP2P en P2P Fiat.

**Cuándo aplica.** Si enviaste el depósito como indicaba el intercambio, no recibiste lo que compraste y el exchange no te reembolsó, MoneroP2P te devuelve lo que enviaste. No hay monto máximo. Pagamos en la misma moneda que enviaste o en su equivalente en otra moneda que acordemos contigo, a una dirección tuya.

**Cómo reclamar.**

1. Escríbenos dentro de los **30 días** siguientes a la creación del intercambio, por el [soporte de Telegram](https://t.me/MoneroP2PFiatBot?start=soporte) (comando /soporte).
2. Incluye el **ID del intercambio** y, si lo tienes, el hash de tu depósito.
3. Primero gestionamos el caso con el exchange y con Trocador. Si el exchange no entrega ni reembolsa, te pagamos nosotros.

**Qué no cubre.**

- Una dirección de destino o de reembolso equivocada que tú escribiste.
- Depósitos en otra moneda o red, enviados después del vencimiento o por un monto distinto, cuando el exchange no los puede devolver por esa causa.
- Fondos retenidos mientras el exchange tenga abierta una revisión propia (por ejemplo, de cumplimiento). Esperamos a que termine; si al final no entrega ni reembolsa, la garantía aplica.
- Fondos de origen ilícito, personas o direcciones sancionadas, o intentos de abuso.
- Los swaps atómicos y las órdenes P2P entre usuarios, que se protegen con su contrato o su escrow y su apelación, no con esta garantía.

## Datos de los intercambios instantáneos

Los exchanges listados en Trocador exigen que, al crear un intercambio, guardemos tu dirección IP, el idioma y los datos de tu navegador ligados al ID del intercambio. Los detalles están en la [política de privacidad](/es/privacidad/).

## Tus responsabilidades

- Guardar tu archivo de recuperación y su contraseña.
- Verificar las direcciones que introduces.
- Actuar dentro de los plazos del contrato, del intercambio o de la orden.
- Cumplir las leyes de tu país, incluidas las fiscales y las de control de cambios.
- No usar el servicio para actividades ilícitas.

## Comisiones

- **Swaps atómicos:** el contrato cobra una comisión porcentual en cada swap completado, con un tope de 1 % fijado en el código.
- **Exchange instantáneo:** la cotización ya incluye la comisión del exchange y un margen de 1 % para MoneroP2P. La cantidad que ves es la que recibes (aproximada si el precio es flotante).
- Las redes cobran además sus propias comisiones.

## Sin otras garantías

Salvo la Garantía MoneroP2P descrita arriba, el software se ofrece "tal cual", sin garantías de ningún tipo. Puede contener errores. Los precios los fijan los makers, los anunciantes o los exchanges y pueden cambiar.

## Limitación de responsabilidad

Salvo la Garantía MoneroP2P, y en la medida que permita la ley, no respondemos por pérdidas derivadas del uso del software, errores de usuario, plazos no atendidos, congelación de fondos por el emisor de USDT, fallas de redes o de nodos, ni por actos de makers, anunciantes u otros terceros.

## Restricciones por región

Podemos bloquear el acceso desde ciertos países por razones legales.

## Cambios

Podemos actualizar estos términos. La fecha de "Última actualización" indica la versión vigente. Un cambio no reduce la garantía de un intercambio creado antes.

## Contacto

[Soporte por Telegram](https://t.me/MoneroP2PFiatBot?start=soporte) o la [página de contacto](/es/contacto/).
