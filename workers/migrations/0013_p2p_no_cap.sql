-- P2P Fiat sin tope por orden: 0 = sin tope (el admin puede volver a poner uno).
UPDATE p2p_settings SET value = '0' WHERE key = 'cap_usd';
