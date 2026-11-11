---
name: prisma-smart-build
description: Compilação Inteligente para projetos gerados pelo agente da Prisma IDE.
---
# Compilação Inteligente

Identificar projeto e alvo: Android APK/AAB; Windows EXE/instalador; Godot/Unity conforme exportação. Verificar SDKs, Gradle, Java, .NET, toolchains e versões antes de executar. Se faltar ferramenta, apresentar nome, origem oficial, tamanho estimado quando disponível e solicitar permissão; baixar/configurar somente quando autorizado e tecnicamente possível. Executar build, analisar erros, validar artefato real e nunca declarar sucesso sem comprovação.

## Regras comuns
- Alterar somente os projetos gerados, nunca o visual da Prisma IDE.
- Preservar arquivos e dependências existentes sempre que possível.
- Não afirmar que ferramentas foram instaladas, testes executados ou builds concluídos sem evidência.
- Uma Skill fornece instruções; execução requer integração com ferramentas reais do agente.
