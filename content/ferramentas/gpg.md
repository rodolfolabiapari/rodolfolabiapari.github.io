---
title: GPG (GnuPG)
created: 2026-09-04
updated: 2026-09-09
draft: false
tags:
  - ferramenta
  - gpg
  - seguranca
  - criptografia
  - cheatsheet
description: Operações e comandos do GPG (GnuPG).
lang: pt-br
enableToc: true
aliases:
  - gpg (GnuPG)
  - GnuPG
---

> Você pode me contatar usando gpg em [[Contato via Criptografia GPG]].

## Guia rápido do gpg

> Testado com gpg (GnuPG) `2.4.9`.

Listar chaves públicas

```
gpg --list-keys
```

Listar todas as chaves secretas

```
gpg --list-secret-keys
```

### Gerando uma nova chave PGP/GPG

Instale o comando gpg (#gnupg).

```bash
sudo apt install gnupg
sudo pacman -S gnupg
brew search gnupg
```

Crie um par de chaves com o comando `gpg --full-generate-key`. No menu abaixo, pressione
`Enter` no teclado.

```bash
gpg (GnuPG) 2.4.9; Copyright (C) 2021 Free Software Foundation, Inc.
This is free software: you are free to change and redistribute it.
There is NO WARRANTY, to the extent permitted by law.

Please select what kind of key you want:
   (1) RSA and RSA (default)
   (2) DSA and Elgamal
   (3) DSA (sign only)
   (4) RSA (sign only)
  (14) Existing key from card
Your selection?
```

Depois, use `4096` como tamanho das chaves em bits.

```bash
RSA keys may be between 1024 and 4096 bits long.
What keysize do you want? (3072) 4096
```

Pressione `Enter` para pular a expiração da chave e confirme com `y`.

```bash
Requested keysize is 4096 bits
Please specify how long the key should be valid.
         0 = key does not expire
      <n>  = key expires in n days
      <n>w = key expires in n weeks
      <n>m = key expires in n months
      <n>y = key expires in n years
Key is valid for? (0)
Key does not expire at all
Is this correct? (y/N) y
```

Preencha com suas informações de contato. Depois, pressione `O`.

```bash
GnuPG needs to construct a user ID to identify your key.

Real name: Alice
Email address: alice@mail.com
Comment:
You selected this USER-ID:
    "Alice <alice@mail.com>"

Change (N)ame, (C)omment, (E)mail or (O)kay/(Q)uit? O
```

Ele vai pedir para definir uma senha para suas chaves.

Depois disso, suas chaves serão criadas.

```bash
We need to generate a lot of random bytes. It is a good idea to perform
some other action (type on the keyboard, move the mouse, utilize the
disks) during the prime generation; this gives the random number
generator a better chance to gain enough entropy.

We need to generate a lot of random bytes. It is a good idea to perform
some other action (type on the keyboard, move the mouse, utilize the
disks) during the prime generation; this gives the random number
generator a better chance to gain enough entropy.

gpg: key A1D49A4D3D58F0A5 marked as ultimately trusted
gpg: revocation certificate stored as '/home/alice/.gnupg/openpgp-revocs.d/0B0CCA6AF73C244FDE9A738CA1D49A4D3D58F0A5.rev'
public and secret key created and signed.

pub   rsa4096 2024-04-27 [SC]
      0B0CCA6AF73C244FDE9A738CA1D49A4D3D58F0A5
uid                      Alice <alice@mail.com>
sub   rsa4096 2024-04-27 [E]
```

Você pode usar `gpg --list-keys` para mostrar as chaves públicas e `gpg --list-secret-keys`
para ver suas chaves privadas.

### Importando chaves

Listar o conteúdo de um arquivo de chave sem importá-lo

```
gpg keys.asc
```

Opção verbosa para ver a fingerprint ou também fingerprint e assinaturas

```
gpg --with-subkey-fingerprint keys.asc
gpg -v keys.asc
```

Importar chaves, mesclando com o chaveiro atual

```
gpg --import keys.asc
```

### Editar a confiança da chave

```
gpg --edit-key KEYID
gpg>trust
gpg>(enter trust level)
gpg>save
```

O nível de confiança que você digita é baseado em:

```
1 = I don't know or won't say
2 = I do NOT trust
3 = I trust marginally
4 = I trust fully
5 = I trust ultimately
m = back to the main menu
```

Use _ultimate_ apenas para chaves que você mesmo gerou. Assinar uma chave define automaticamente o nível de confiança dela como _full_.

### Renovar uma (sub)chave expirada

Para alterar a validade de uma chave

```
gpg --edit-key KEYID
gpg>expire
gpg>key 1
gpg>expire
gpg>list
gpg>save
```

Se você tiver mais subchaves, pode editá-las com `key 2`, `key 3` etc. Use `list` para ver os detalhes da chave, incluindo a data de expiração. A chave editada por padrão é a primária quando nenhum `key N` é especificado, ou seja, a primeira chave mostrada na saída de `list`, e também pode ser selecionada manualmente com `key 0`.

Depois exporte a nova chave para distribuição e gere um novo certificado de revogação para guardar com segurança. A chave secreta não muda.

```
gpg -a --export KEYID > public.asc
gpg -a --gen-revoke KEYID > revoke.asc
```

### Criptografia

Criptografar um arquivo para uma chave de destinatário. Isso grava em um nome de arquivo padrão, neste caso `file.txt.gpg`

```
gpg -e -r KEYID file.txt
```

Assinar e criptografar um arquivo

```
gpg -s -e -r KEYID file.txt
```

Criptografar para vários destinatários

```
gpg -e -r KEY1 -r KEY2 -r KEY3 file.txt
```

Criptografar e especificar o arquivo de saída

```
gpg -e -r KEYID -o OUTPUT INPUT
```

A criptografia usa compressão por padrão. Para desativar, use a opção `-z 0`. Isso acelera o processo se você estiver criptografando um arquivo grande que já está comprimido.

```
gpg -e -z 0 -r KEYID file.tar.gz
```

Criptografar conteúdo da entrada padrão

```
cat "my secret message" | gpg -e -r KEYID > message.txt.gpg
tar -jc /var/log/secret | gpg -z 0 -e -r KEYID > secret.tar.bz2.gpg
```

Criptografar um arquivo simetricamente usando uma passphrase

```
gpg -c file.txt
```

### Criar ou verificar assinatura

Assinar um arquivo sem criptografar, usando uma assinatura destacada. Isso grava em um arquivo padrão `file.txt.asc` no exemplo abaixo.

```
gpg -a -s file.txt
```

Já com assinatura clara anexada

```
gpg --clear-sign file.txt
```

Assinar usando uma chave secreta não padrão. Útil se você tiver várias chaves secretas no seu chaveiro.

```
gpg --default-key KEYID -a -s file.txt
```

Verificar uma assinatura clara ou destacada

```
gpg --verify file.txt.asc
```

### Descriptografia

Listar destinatários de um arquivo criptografado

```
gpg --list-only FILE
```

Descriptografar um arquivo para um nome de saída definido pelo usuário

```
gpg -d -o OUTPUT FILE
```

Descriptografar um arquivo usando o nome padrão, por exemplo `file.txt.gpg` descriptografa para `file.txt`

```
gpg -d FILE
```

### Exportando chaves

Exportar uma chave pública ou secreta única, útil para fazer backup de chaves

```
gpg -a --export KEYID > public.asc
gpg -a --export-secret-key KEYID > secret.asc
```

Exportar todas as chaves

```
gpg -a --export > public-all.asc
gpg -a --export-secret-key > secret-all.asc
```

As chaves secretas exportadas são protegidas pela passphrase atual da chave secreta.

## Veja também

- [[Gerando Senhas Fortes]]
