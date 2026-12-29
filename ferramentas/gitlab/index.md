---
title: Gitlab
created: 2026-12-18
updated: 2026-12-18
draft: false
tags:
  - ferramenta
  - compute
  - computing
description: Instalado via omnibus-ctl. É possível ver o status via gitlab-ctl status.
lang: pt-br
enableToc: true
aliases: []
---

## Gitlab Self-hosted

> Não confundir com o `self-compiled`. É o Linux Package (Omnibus)!

Instalado via `omnibus-ctl`. É possível ver o status via `gitlab-ctl status`.
O arquivo de config fica em `/etc/gitlab/gitlab.rb`.

Atualmente o `gitlab.rb` está configurado coisas assim:

```rb
external_url 'https://git.xyz.com.br'
gitlab_rails['smtp_enable'] = true
gitlab_rails['smtp_address'] = "smtp.office365.com"
gitlab_rails['smtp_port'] = 587
gitlab_rails['smtp_user_name'] = "gitlab@lsistemas.com.br"
gitlab_rails['smtp_password'] = "q"
gitlab_rails['smtp_domain'] = "lsistemas.com.br"
gitlab_rails['smtp_authentication'] = "login"
gitlab_rails['smtp_enable_starttls_auto'] = true
gitlab_rails['smtp_tls'] = false
gitlab_rails['smtp_ssl'] = false
gitlab_rails['max_artifacts_size'] = 1024
gitlab_rails['smtp_openssl_verify_mode'] = 'peer'
gitlab_rails['smtp_ca_path'] = "/etc/ssl/certs"
gitlab_rails['smtp_ca_file'] = "/etc/ssl/certs/ca-bundle.crt"
gitlab_rails['gitlab_email_enabled'] = true
gitlab_rails['gitlab_email_from'] = 'gitlab@lsistemas.com.br'
gitlab_rails['gitlab_email_reply_to'] = 'noreply@example.com'
gitlab_rails['backup_upload_connection'] = {
  'provider' => 'AWS',
  'region' => 'us-east-1',
  #'aws_access_key_id' => 'AKIAKIAKI',
  #'aws_secret_access_key' => 'secret123',
  # # If IAM profile use is enabled, remove aws_access_key_id and aws_secret_access_key
  'use_iam_profile' => true
}
gitlab_rails['backup_upload_remote_directory'] = 'l-gitlab-backup-files'
nginx['client_max_body_size'] = '1024m'
```

## Registro E Certificados De DNS

O Gitlab, [segundo sua documentação sobre ssl](https://docs.gitlab.com/omnibus/settings/ssl/#enable-the-lets-encrypt-integration), tem o <span class="seed" title="Esta nota não está disponível por: 1) não existir ainda; ou 2) ser de classificação interna/restrita.">Let&#x27;s Encrypt</span> e que gera os arquivos de certificados automaticamente.

## Gitlab Container Registry

1. Criar um bucket na AWS;
2. Criar uma chave de acesso ao bucket e criar políticas de segurança para acesso;
	1. <https://distribution.github.io/distribution/storage-drivers/s3/#s3-permission-scopes>
	2. <https://docs.gitlab.com/administration/packages/container_registry/#use-object-storage>
	3. tentar utilizar vpcendpoint
3. Antes de encostar no gitlab, fazer backup!
4. Alterar no IAC da instância EC2 do Gitlab para aceitar conexões na nova porta 5005
5. Habilitar no `/etc/gitlab/gitlab.rb` para o registry opere no AWS S3;
	1. `gitlab-ctl reconfigure` e em seguida `gitlab-ctl restart`
6. Certificar que o Certificado e DNS deles responde pelo `registry.xyz.com.br`;
	1. <https://docs.gitlab.com/administration/packages/container_registry/#configure-container-registry-under-its-own-domain>
7. Qualquer nova alteração no registry `gitlab-ctl reconfigure` e em seguida `gitlab-ctl restart registry`
8. Alterar a pipeline de CI para publicar as imagens do container no Gitlab Registry;
9. Configurar permissão no <span class="seed" title="Esta nota não está disponível por: 1) não existir ainda; ou 2) ser de classificação interna/restrita.">Kubernetes</span> para acesso e Download do Registry do Gitlab.

```rb
################################################################################
## Container Registry settings
##! Docs: https://docs.gitlab.com/ee/administration/packages/container_registry.html
################################################################################

registry_external_url 'https://registry.xyz.com.br'

### Settings used by GitLab application
gitlab_rails['registry_enabled'] = true
gitlab_rails['registry_host'] = "registry.xyz.com.br"
gitlab_rails['registry_port'] = "5005"

### Registry backend storage
###! Docs: https://docs.gitlab.com/ee/administration/packages/container_registry.html#configure-storage-for-the-container-registry
registry['storage'] = {
  's3_v2' => {  # Beta driver
    'accesskey' => '<s3-access-key>',
    'secretkey' => '<s3-secret-key-for-access-key>',
    'bucket' => '<your-s3-bucket>',
    'region' => '<your-s3-region>',
    'regionendpoint' => '<your-s3-vpc-endpoint>',
    'pathstyle' => false
  }
}
```

## Fazendo Backup

Backup básico

```bash
# cria um .tar com tudo que tem dentro da instância
# salvo em /var/opt/gitlab/backups/
gitlab-backup create
# Em versoes antigas pode ser `gitlab-rake gitlab:backup:create`
```

> Mova os arquivos utilizando <span class="seed" title="Esta nota não está disponível por: 1) não existir ainda; ou 2) ser de classificação interna/restrita.">comando scp</span> ou o <span class="seed" title="Esta nota não está disponível por: 1) não existir ainda; ou 2) ser de classificação interna/restrita.">rsync</span>.

Backup manual das configs e segredos:

```bash
# Cria um diretório temporário seguro para o seu backup de configuração
sudo mkdir -p /secret-gitlab-backups

# Copia o arquivo principal de configuração do GitLab
sudo cp /etc/gitlab/gitlab.rb /secret-gitlab-backups/gitlab.rb.$(date +%F)

# Copia os segredos e chaves de criptografia (Se perder este arquivo, os dados criptografados serão ilegíveis!)
sudo cp /etc/gitlab/gitlab-secrets.json /secret-gitlab-backups/gitlab-secrets.json.$(date +%F)

# Copia os certificados SSL (se você os gerencia manualmente nesta pasta)
sudo cp -r /etc/gitlab/ssl /secret-gitlab-backups/ssl-backup.$(date +%F)
```

> Mova os arquivos utilizando <span class="seed" title="Esta nota não está disponível por: 1) não existir ainda; ou 2) ser de classificação interna/restrita.">comando scp</span> ou o <span class="seed" title="Esta nota não está disponível por: 1) não existir ainda; ou 2) ser de classificação interna/restrita.">rsync</span>.

Valide a saúde antes de continuar

```bash
# Verifica o status de todos os serviços
sudo gitlab-ctl status

# Executa uma checagem de integridade no GitLab
sudo gitlab-rake gitlab:check
```

## FAQ

```bash
# --- GERENCIAMENTO DO SERVIÇO (RECONFIGURAÇÃO E STATUS) ---

# Aplica as configurações do arquivo /etc/gitlab/gitlab.rb (essencial após qualquer mudança)
sudo gitlab-ctl reconfigure

# Verifica o status atual de todos os componentes do GitLab (Puma, Sidekiq, Nginx, etc.)
sudo gitlab-ctl status

# Reinicia todos os serviços do GitLab (ou adicione o nome de um serviço específico no final)
sudo gitlab-ctl restart

# Inicia todos os serviços que estejam parados
sudo gitlab-ctl start

# Para temporariamente todos os serviços do GitLab
sudo gitlab-ctl stop

# Exibe os logs em tempo real de todos os serviços (pressione Ctrl+C para sair)
sudo gitlab-ctl tail

# --- MANUTENÇÃO, BACKUP E DIAGNÓSTICO ---

# Cria um backup completo da instância (repositórios, banco de dados e uploads)
sudo gitlab-backup create

# Executa uma série de testes de checagem para garantir que o sistema e as permissões estão corretos
sudo gitlab-rake gitlab:check SANITY=true

# Limpa o cache interno do GitLab (útil se encontrar comportamentos estranhos na interface)
sudo gitlab-rake cache:clear

# --- INTERFACE DE LINHA DE COMANDO (CONSOLE) ---

# Abre o console interativo do GitLab (Ruby on Rails) para manipulação direta de dados e usuários
sudo gitlab-rails console

# --- GERENCIAMENTO DE EXECUTORES (GITLAB RUNNER) ---

# Registra um novo Runner na instância (será solicitado a URL e o Token do GitLab)
sudo gitlab-runner register

# Lista todos os Runners instalados e configurados na máquina atual
sudo gitlab-runner list

# Reinicia o serviço do GitLab Runner para aplicar novas configurações do config.toml
sudo systemctl restart gitlab-runner
```
