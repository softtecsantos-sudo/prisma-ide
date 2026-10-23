# Prisma AI

Prisma is an AI coding IDE built on top of the open source Code - OSS editor. This repository contains the full editor source with Prisma product branding and the Prisma AI assistant included as a built-in extension.

## Why I am building it

I clean snow in Siberia, where winter can reach -30 °C. I am building Prisma as a portfolio project and as a step toward changing my life through software development. The goal is to turn that motivation into a real, usable product, one feature at a time.

## Prisma features

- Prisma identity in the desktop application and its workspace storage.
- Built-in Prisma AI panel in the activity bar.
- Chat with an OpenAI Chat Completions compatible provider.
- Secure API key storage using the editor's SecretStorage API.
- Ask the assistant about selected code from the editor context menu.
- Portuguese interface, green Prisma visual identity, and the Prisma Night editor theme.

## Run the IDE from source on Windows

Use Node.js compatible with the `.nvmrc` file, Git, and the source-build prerequisites documented by the upstream Code - OSS project.

1. Open a terminal in this repository and run `npm install`.
2. Start the development watchers with `npm run watch`.
3. In a second terminal, launch `scripts\code.bat`.
4. In Prisma, open the Command Palette and choose **Prisma: Configure API Key**.
5. Configure **Prisma AI: Model** and **Prisma AI: API Base URL** in Settings if your provider needs different values.

The first launch compiles the editor and its built-in extensions. It can take a while and needs the disk and memory required by a full editor source build.

## Source and license

Prisma is based on Microsoft's [Code - OSS repository](https://github.com/microsoft/vscode). The upstream source is licensed under MIT; see [LICENSE.txt](LICENSE.txt) and [UPSTREAM.md](UPSTREAM.md). Prisma-specific code is in `extensions/prisma-ai`.

## Current scope

This is a source-based Prisma IDE, not a separate installer package yet. The first Prisma AI iteration talks to one OpenAI-compatible chat endpoint and requires a key you provide. A dedicated installer, streaming responses, and code-change review are planned follow-up work.
