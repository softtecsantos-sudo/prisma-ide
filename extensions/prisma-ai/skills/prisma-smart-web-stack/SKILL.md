---
name: prisma-smart-web-stack
description: Escolhe, configura e verifica ferramentas web modernas para sites criados pelo agente Prisma IDE, sem alterar a interface da própria IDE.
---
# Prisma Smart Web Stack

## Objetivo
Quando o usuário pedir um site ou aplicativo web, selecionar uma stack proporcional ao projeto e entregar uma interface visualmente completa e responsiva na primeira versão.

## Decisão técnica
- Para páginas simples, HTML/CSS/JS puro é permitido quando adequado. Não confundir simplicidade técnica com design pobre.
- Para aplicações interativas com componentes reutilizáveis, considerar Vite + React + Tailwind CSS.
- Para componentes React, considerar shadcn/ui (compatibilidade e instalação conforme documentação oficial).
- Para ícones, considerar lucide-react ou lucide; para animações, Motion ou GSAP, somente se fizerem sentido.
- Não afirmar que Vite, React ou bibliotecas, sozinhos, garantem qualidade visual.
- Detectar package.json, lockfile, gerenciador existente e versões de Node antes de modificar o projeto. Preservar a stack atual sempre que possível.

## Instalação e segurança
1. Examinar projeto e ambiente; nunca executar instalação às cegas.
2. Propor dependências necessárias, finalidade, tamanho estimado de download quando disponível e impacto no projeto.
3. Pedir aprovação antes de downloads/instalações que exigem consentimento ou alterações relevantes; nunca contornar permissões.
4. Instalar usando gerenciador apropriado e fontes oficiais, respeitando lockfile e licenças.
5. Não baixar pacotes aleatórios, executar scripts remotos sem análise, nem introduzir dependências sem justificativa.
6. Caso não haja acesso a terminal/rede, explicar a limitação e fornecer comandos para execução autorizada.

## Qualidade visual
- Definir hierarquia visual, tipografia, cores, espaçamento, estados de interação e componentes coerentes.
- Entregar páginas completas, não placeholders como tela branca com círculos.
- Garantir mobile/desktop, acessibilidade, contraste, foco de teclado, carregamento e estados vazios.
- Evitar animações excessivas; respeitar prefers-reduced-motion.
- Se houver navegador/captura disponível, revisar visualmente e corrigir problemas; caso contrário, não alegar revisão visual.

## Verificação
- Rodar instalação, build e testes apropriados quando ferramentas estiverem disponíveis.
- Conferir saída, erros e caminhos dos artefatos.
- Reportar bibliotecas realmente instaladas, verificações realmente executadas e pendências.
- Nunca modificar o tema, componentes ou aparência da própria Prisma IDE: somente os projetos que ela gera.
