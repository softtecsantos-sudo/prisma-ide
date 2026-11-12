---
name: prisma-smart-toolchains
description: Detecta e prepara toolchains oficiais para compilar APKs Android e aplicativos Windows quando solicitado.
---
# Toolchains para compilações Android e Windows

Ative esta Skill quando a pessoa pedir para compilar, gerar APK/AAB, criar EXE/instalador ou preparar um projeto para distribuição. Primeiro identifique o framework e o alvo inspecionando os arquivos do projeto. Não instale ferramentas apenas porque foram mencionadas; verifique se o projeto realmente precisa delas.

## Android (APK/AAB)

- Projeto Gradle nativo: prefira o Gradle Wrapper já versionado (`gradlew`/`gradlew.bat`) e confira `gradle-wrapper.properties`; não instale Gradle global se o wrapper funcionar.
- Android Gradle Plugin: leia `plugins {}`, `build.gradle(.kts)` e `settings.gradle(.kts)` e confira a compatibilidade requerida com Java e Android SDK.
- Java/JDK: verifique `java -version` e a versão requerida pelo Gradle/Android Gradle Plugin. Use uma distribuição OpenJDK oficial, preferindo Eclipse Temurin (Adoptium) ou Microsoft Build of OpenJDK; não altere a versão do projeto sem necessidade.
- Android SDK: verifique `sdkmanager`, `ANDROID_HOME`/`ANDROID_SDK_ROOT` e os pacotes requeridos pelo `compileSdk`. Use Android SDK Command-line Tools e pacotes do SDK Manager da documentação oficial Android.
- Flutter: use `flutter doctor -v` e a versão Flutter indicada pelo projeto; confirme Android SDK e JDK que o Flutter está usando.
- React Native: identifique a versão do React Native, Node e Gradle no projeto; use o wrapper e as instruções oficiais da versão existente.
- Antes do build, confirme o alvo e use a tarefa apropriada, normalmente `assembleDebug`/`assembleRelease` ou `bundleRelease`. Valide o APK/AAB gerado e informe o caminho exato.

## Aplicativos Windows para PC

- .NET/WPF/WinUI: leia `.csproj`, `global.json` e `TargetFramework`; verifique `dotnet --info`. Instale apenas o .NET SDK oficial da linha necessária. Use `dotnet publish` com o framework, runtime e modo self-contained/installer compatíveis com o pedido.
- Electron/Tauri: inspecione `package.json`, lockfile, configuração Tauri e toolchain existente. Preserve o gerenciador de pacotes e versões do projeto. Electron usa Node e ferramentas de empacotamento já declaradas; Tauri pode exigir Rust e, no Windows, Visual Studio Build Tools e WebView2 conforme a versão.
- C++/Qt ou outras stacks: identifique os arquivos de configuração existentes (por exemplo CMake, `.sln`, `.vcxproj`) e a versão do compilador esperada. Prefira o toolchain já configurado pelo projeto; não substitua a stack.
- Gere um instalador somente se o projeto já tiver configuração para isso ou se a pessoa solicitar. Use a ferramenta definida no projeto (por exemplo WiX ou Inno Setup) e valide que o artefato apareceu no caminho esperado.

## Verificação, origem e autorização

1. Inspecione os arquivos relevantes (`list_files`, `read_file`) e detecte ferramentas/versões com comandos de consulta, usando `run_terminal` somente após a confirmação exibida pela Prisma.
2. Se faltar ferramenta, explique antes de baixar: nome, por que é necessária, versão compatível, fornecedor e página oficial, tamanho estimado do download se a fonte oficial informar, e espaço adicional esperado para instalação. Se não conseguir confirmar tamanho, diga que a estimativa não está disponível.
3. Peça autorização explícita no chat antes de iniciar instalação ou download. A confirmação do terminal da Prisma continua obrigatória para cada comando. Não contorne bloqueios, políticas, permissões administrativas ou avisos do sistema.
4. Use somente fornecedores e páginas oficiais (Android Developers, Gradle, Adoptium, Microsoft .NET/Visual Studio, Rust, Flutter ou a documentação oficial do framework). Nunca execute scripts remotos sem inspeção.
5. Após autorização, instale apenas o componente faltante e compatível, verifique a instalação com sua opção de versão/diagnóstico e então continue o build solicitado.
6. Em cada etapa mostre progresso e resultado. Não diga que instalou ou compilou até confirmar a saída e localizar o APK/AAB/EXE/instalador real. Se a máquina não tiver permissões, rede ou espaço, explique o bloqueio e pare antes de qualquer alteração.

## Regras de segurança

- Limite comandos ao workspace e aos diretórios de instalação documentados; não apague caches nem arquivos do usuário como etapa de instalação.
- Não peça para o usuário colar tokens ou credenciais no chat e não leia arquivos de segredo.
- Não eleve privilégios, altere políticas de execução, publique releases ou faça deploy.
- Não solicite instalação de Android SDK para builds de desktop, nem ferramentas desktop para gerar APKs, salvo dependência explícita do projeto.
