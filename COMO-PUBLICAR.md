# Como colocar o AgendaFácil no ar (grátis)

O site é o mesmo código do protótipo do Figma Make (React + Vite), com o
lembrete de aula adicionado. Você **não precisa instalar nada** no computador:
o Vercel monta o site sozinho a partir do GitHub.

## 1. Subir o código para o GitHub (pelo navegador)

1. Crie uma conta grátis em https://github.com (se ainda não tiver).
2. Clique em **New repository** → nome `agendafacil` → **Public** → **Create repository**.
3. Na página do repositório vazio, clique em **uploading an existing file**.
4. Abra a pasta `AgendaFácil` no Explorador de Arquivos, selecione **tudo que
   está dentro dela** (inclusive a pasta `.figma`) e arraste para a página.
   - Se a pasta `.figma` não aparecer, ative em *Exibir → Mostrar → Itens ocultos*.
   - Não envie a pasta `node_modules`, se ela existir.
5. Clique em **Commit changes**.

## 2. Publicar no Vercel

1. Entre em https://vercel.com e clique em **Sign up → Continue with GitHub**
   (plano **Hobby**, que é gratuito).
2. **Add New… → Project** → escolha o repositório `agendafacil` → **Import**.
3. O Vercel detecta **Vite** sozinho. Não mude nada e clique em **Deploy**.
4. Em cerca de 1 minuto você recebe um link como `agendafacil.vercel.app`.

Toda vez que você alterar um arquivo no GitHub, o Vercel atualiza o site sozinho.

## 3. Como demonstrar o lembrete

- **Automático:** 4 segundos depois de abrir o site aparece o banner
  "AgendaFácil · agora — Aula em 24 minutos".
- **No sino** (canto superior, ao lado de "Nova aula"): clique para disparar o
  lembrete de novo quando quiser. Na primeira vez o navegador pergunta se pode
  mostrar notificações. Clicando em **Permitir**, o lembrete também aparece
  como notificação de verdade do Windows/celular.
- As notificações do sistema só funcionam no link `https://` do Vercel (ou em
  `localhost`), não abrindo o arquivo direto do computador.

## 4. E o Supabase?

Para a demonstração ele **não é necessário**: as aulas de exemplo já estão no
código. Ele só entra se vocês quiserem salvar de verdade as aulas marcadas no
botão "Nova aula" (é o PostgreSQL que o slide 3 diz que "fica para depois").
O plano gratuito do Supabase serve para isso quando chegar a hora.

## (Opcional) Rodar no próprio computador

Precisa do Node.js 22 (https://nodejs.org, versão LTS). Depois, dentro da pasta:

```
npm install
npm run dev
```

E abra http://localhost:8443
