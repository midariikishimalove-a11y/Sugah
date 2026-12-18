# Projeto Sugah

Experiência interativa de enigmas, com estética de investigação paranormal e uma carta especial como recompensa final. Funciona como site estático, sem servidor de aplicação, dependências, instalação de Node.js ou processo de build.

## Publicar no GitHub Pages

1. Crie um repositório vazio no GitHub, por exemplo, `projeto-sugah`.
2. Extraia o ZIP e envie **todos os arquivos e pastas extraídos** à raiz do repositório. O arquivo `index.html` deve ficar diretamente na raiz, ao lado de `base.css` e `.nojekyll`. Não envie o ZIP fechado.
3. Em **Settings → Pages**, na seção **Build and deployment**, selecione **Deploy from a branch**.
4. Escolha a branch `main`, a pasta `/(root)` e clique em **Save**.
5. Depois de o deploy terminar, abra o endereço indicado em Pages. Normalmente ele tem a forma `https://SEU-USUARIO.github.io/projeto-sugah/`.

Documentação oficial: https://docs.github.com/pt/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site

### Alternativa com Git no Linux

No terminal, estando na pasta que contém o `index.html`:

```bash
git init -b main
git add .
git commit -m "Publicar Projeto Sugah"
git remote add origin https://github.com/SEU-USUARIO/projeto-sugah.git
git push -u origin main
```

Substitua `SEU-USUARIO` pelo nome da sua conta e confirme que o repositório já existe e que está autenticada no GitHub. Depois, configure o Pages como descrito acima.

## Testar no computador

Não abra apenas o HTML por duplo clique: as funções criptográficas precisam de HTTPS ou localhost. No terminal, dentro desta pasta, execute:

```bash
python3 -m http.server 8080
```

Abra http://localhost:8080 no navegador. Para encerrar o servidor, pressione Ctrl+C.

## O que está incluído

- Tela inicial e nove enigmas, com pistas, efeitos sonoros e progresso local.
- Cofre final e abertura animada da carta.
- Música fornecida pela responsável pelo projeto, reproduzida ao abrir a carta, com pausa e volume.
- Imagens, fontes e estilos locais; não é necessário instalar dependências.

## Antes de publicar

O GitHub Pages normalmente disponibiliza o site na internet para qualquer visitante. O cofre é parte do jogo e não equivale a autenticação privada: todo o código e os arquivos enviados ao repositório podem ser acessados. Certifique-se de que o conteúdo não revela informações pessoais que você queira manter em segredo. A carta original está preservada em seu registro criptografado, sem impressão de seu texto neste README.

As fotos, artes, música, marcas e personagens de terceiros pertencem aos respectivos titulares. Consulte `CREDITOS.md` e verifique as permissões necessárias antes de disponibilizar esses materiais publicamente. Este é um projeto de fã, não uma publicação oficial.
