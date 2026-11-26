# Convite — Maria Vitória & Mateus Gustavo

Aplicação editável em React + Vite. Para abrir no VS Code, extraia a pasta do ZIP e abra nela um terminal.

## Executar

Pré-requisitos: Node.js 20 ou mais recente e pnpm. No terminal, rode:

```bash
pnpm install
pnpm dev
```

O Vite mostrará o endereço local, normalmente `http://localhost:5173`. Para gerar a versão estática de produção, use `pnpm build`; os arquivos finais ficarão na pasta `dist/`.

## Alterar número do WhatsApp

Abra `client/src/config.ts` e preencha `WHATSAPP_NUMBER` apenas com dígitos, incluindo código do país, DDD e número. Exemplo ilustrativo: `5538999999999`. Não inclua `+`, espaços, traços ou parênteses. O convite abre uma mensagem preenchida; a presença só fica confirmada depois que a pessoa revisa e envia a mensagem no WhatsApp.

## Trocar ou adicionar fotos

A primeira foto recebida já está em `client/public/images/casal-01.jpeg`. Para usar a segunda foto, copie-a para `client/public/images/casal-02.jpeg`; o código já está configurado para alternar entre elas. Se quiser outros nomes, altere a lista `COUPLE_PHOTOS` em `client/src/config.ts` para os caminhos relativos à pasta `client/public`, começando por `/images/`.

## Dados do convite

Os nomes, a data e o local podem ser alterados em `client/src/pages/Home.tsx`. A data é tratada como horário de Brasília (UTC−3). As fontes tipográficas do Google Fonts precisam de conexão; os ícones e a foto incluída funcionam localmente.
