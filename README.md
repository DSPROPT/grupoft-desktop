# GRUPO FT Desktop Application

Aplicação desktop para Windows construída com Electron.

## Requisitos

- Node.js 18 ou superior
- npm ou yarn

## Instalação

```bash
cd electron-app
npm install
```

## Desenvolvimento

Para executar em modo de desenvolvimento:

```bash
npm start
```

## Build para Produção

### Windows

```bash
npm run build:win
```

O instalador será gerado em `dist/GrupoFT-Setup-X.X.X.exe`

### macOS (requer macOS)

```bash
npm run build:mac
```

### Linux

```bash
npm run build:linux
```

## Estrutura do Projeto

```
electron-app/
├── main.js          # Processo principal do Electron
├── preload.js       # Script de preload para segurança
├── package.json     # Configuração do projeto
├── resources/       # Recursos (ícones, etc.)
│   ├── icon.png     # Ícone PNG (512x512)
│   ├── icon.ico     # Ícone Windows
│   └── icon.icns    # Ícone macOS
└── dist/            # Pasta de output (gerada pelo build)
```

## Preparação dos Ícones

Antes do build, é necessário preparar os ícones:

1. **icon.png** - Ícone PNG 512x512 pixels
2. **icon.ico** - Ícone Windows (pode ser convertido do PNG usando ferramentas online)
3. **icon.icns** - Ícone macOS (necessário apenas para build macOS)

### Converter PNG para ICO

Use ferramentas online como:
- https://convertio.co/png-ico/
- https://icoconvert.com/

## Funcionalidades

- ✅ Carrega o site grupoft.pt numa janela nativa
- ✅ Menu de aplicação personalizado em português
- ✅ Ícone na bandeja do sistema (system tray)
- ✅ Minimiza para a bandeja ao fechar
- ✅ Auto-atualizações (requer configuração adicional)
- ✅ Notificações nativas do Windows
- ✅ Atalhos de teclado
- ✅ Prevenção de múltiplas instâncias

## Distribuição

Após o build, copie o ficheiro `.exe` gerado para:

```
/public/downloads/GrupoFT-Setup-X.X.X.exe
```

E atualize a versão na página `/src/app/download/page.tsx`.

## Assinatura de Código (Opcional mas Recomendado)

Para evitar avisos do Windows SmartScreen, é recomendado assinar o executável com um certificado de assinatura de código.

Pode obter certificados de:
- DigiCert
- Sectigo
- GlobalSign

## Suporte

Para questões sobre a aplicação desktop:
- Email: geral@grupoft.pt
- Telefone: 291 282 581
