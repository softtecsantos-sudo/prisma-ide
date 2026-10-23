import * as vscode from 'vscode';

type ChatMessage = { role: 'user' | 'assistant'; content: string };

export function activate(context: vscode.ExtensionContext): void {
  const provider = new PrismaChatProvider(context);
  context.subscriptions.push(
    vscode.window.registerWebviewViewProvider('prisma.chat', provider, {
      webviewOptions: { retainContextWhenHidden: true }
    }),
    vscode.commands.registerCommand('prisma.newChat', () => provider.newChat()),
    vscode.commands.registerCommand('prisma.askSelection', () => askAboutSelection(provider)),
    vscode.commands.registerCommand('prisma.setApiKey', () => setApiKey(context)),
    vscode.commands.registerCommand('prisma.clearApiKey', () => clearApiKey(context))
  );
}

async function setApiKey(context: vscode.ExtensionContext): Promise<void> {
  const key = await vscode.window.showInputBox({
    title: 'Configurar Prisma AI',
    prompt: 'Cole a chave da API do seu provedor compatível com OpenAI',
    password: true,
    ignoreFocusOut: true
  });
  if (key?.trim()) {
    await context.secrets.store('prisma.apiKey', key.trim());
    vscode.window.showInformationMessage('Chave salva no armazenamento seguro do VS Code.');
  }
}

async function clearApiKey(context: vscode.ExtensionContext): Promise<void> {
  await context.secrets.delete('prisma.apiKey');
  vscode.window.showInformationMessage('Chave da API removida.');
}

async function askAboutSelection(provider: PrismaChatProvider): Promise<void> {
  const editor = vscode.window.activeTextEditor;
  if (!editor || editor.selection.isEmpty) {
    vscode.window.showInformationMessage('Selecione um trecho de código antes de perguntar ao Prisma.');
    return;
  }
  const code = editor.document.getText(editor.selection);
  const language = editor.document.languageId;
  const prompt = await vscode.window.showInputBox({
    title: 'Perguntar ao Prisma sobre o código selecionado',
    prompt: 'O que você quer entender ou mudar?',
    placeHolder: 'Ex.: explique este trecho ou sugira uma forma mais simples'
  });
  if (prompt?.trim()) {
    await provider.revealAndAsk(`${prompt.trim()}\n\nTrecho selecionado (${language}):\n\`\`\`${language}\n${code}\n\`\`\``);
  }
}

class PrismaChatProvider implements vscode.WebviewViewProvider {
  private view?: vscode.WebviewView;
  private history: ChatMessage[] = [];
  private busy = false;

  constructor(private readonly context: vscode.ExtensionContext) {}

  resolveWebviewView(view: vscode.WebviewView): void {
    this.view = view;
    view.webview.options = { enableScripts: true, localResourceRoots: [this.context.extensionUri] };
    view.webview.html = this.getHtml(view.webview);
    view.webview.onDidReceiveMessage(async (message: { type?: string; text?: string }) => {
      if (message.type === 'send' && typeof message.text === 'string') await this.ask(message.text);
      if (message.type === 'newChat') this.newChat();
      if (message.type === 'setKey') await vscode.commands.executeCommand('prisma.setApiKey');
    }, undefined, this.context.subscriptions);
  }

  async revealAndAsk(text: string): Promise<void> {
    await vscode.commands.executeCommand('workbench.view.extension.prisma');
    this.view?.show?.(true);
    await this.ask(text);
  }

  newChat(): void {
    this.history = [];
    this.view?.webview.postMessage({ type: 'clear' });
  }

  private async ask(text: string): Promise<void> {
    if (this.busy) return;
    const apiKey = await this.context.secrets.get('prisma.apiKey');
    if (!apiKey) {
      const choice = await vscode.window.showInformationMessage('Configure uma chave de API para conversar com o Prisma.', 'Configurar agora');
      if (choice === 'Configurar agora') await vscode.commands.executeCommand('prisma.setApiKey');
      return;
    }

    this.busy = true;
    this.history.push({ role: 'user', content: text });
    this.view?.webview.postMessage({ type: 'user', text });
    this.view?.webview.postMessage({ type: 'busy', value: true });
    try {
      const config = vscode.workspace.getConfiguration('prisma');
      const baseUrl = String(config.get('apiBaseUrl', 'https://api.openai.com/v1')).replace(/\/+$/, '');
      const model = String(config.get('model', 'gpt-4o-mini'));
      const systemPrompt = String(config.get('systemPrompt', 'Você é o Prisma, um assistente de programação.'));
      const response = await fetch(`${baseUrl}/chat/completions`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${apiKey}` },
        body: JSON.stringify({ model, messages: [{ role: 'system', content: systemPrompt }, ...this.history] }),
        signal: AbortSignal.timeout(120_000)
      });
      if (!response.ok) {
        const detail = (await response.text()).slice(0, 600);
        throw new Error(`A API respondeu ${response.status}: ${detail}`);
      }
      const data = await response.json() as { choices?: Array<{ message?: { content?: string } }> };
      const answer = data.choices?.[0]?.message?.content;
      if (!answer) throw new Error('A API não retornou uma resposta de texto.');
      this.history.push({ role: 'assistant', content: answer });
      this.view?.webview.postMessage({ type: 'assistant', text: answer });
    } catch (error) {
      const detail = error instanceof Error ? error.message : 'Erro inesperado.';
      this.view?.webview.postMessage({ type: 'error', text: detail });
      vscode.window.showErrorMessage(`Prisma: ${detail}`);
    } finally {
      this.busy = false;
      this.view?.webview.postMessage({ type: 'busy', value: false });
    }
  }

  private getHtml(webview: vscode.Webview): string {
    const nonce = [...Array(32)].map(() => Math.random().toString(36)[2]).join('');
    const cssUri = webview.asWebviewUri(vscode.Uri.joinPath(this.context.extensionUri, 'media', 'chat.css'));
    const jsUri = webview.asWebviewUri(vscode.Uri.joinPath(this.context.extensionUri, 'media', 'chat.js'));
    return `<!DOCTYPE html>
<html lang="pt-BR"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src ${webview.cspSource}; script-src 'nonce-${nonce}'; img-src ${webview.cspSource} data:;"><link rel="stylesheet" href="${cssUri}">
<title>Prisma AI</title></head><body><header class="topbar"><div class="brand"><span class="gem">◇</span><span>prisma</span><span class="ai">AI</span></div><button id="new-chat" class="icon-button" title="Nova conversa" aria-label="Nova conversa">＋</button></header>
<main id="conversation"><section class="welcome"><div class="orb">◇</div><p class="eyebrow">SEU PARCEIRO DE CÓDIGO</p><h1>Vamos criar<br><span>algo que importa.</span></h1><p class="subcopy">Descreva uma ideia, peça ajuda ou explore o código que você já tem.</p><div class="suggestions"><button data-prompt="Me ajude a entender a estrutura deste projeto.">Entenda este projeto <span>↗</span></button><button data-prompt="Quero criar algo novo. Me ajude a planejar os primeiros passos.">Comece uma ideia <span>↗</span></button></div></section><div id="messages" aria-live="polite"></div></main>
<footer><div class="composer"><textarea id="prompt" rows="1" placeholder="Pergunte qualquer coisa…" aria-label="Mensagem para Prisma"></textarea><button id="send" aria-label="Enviar mensagem" title="Enviar">↑</button></div><div class="footer-note"><span class="status-dot"></span> Prisma está pronto <button id="settings">Configurar API</button></div></footer>
<script nonce="${nonce}" src="${jsUri}"></script></body></html>`;
  }
}

export function deactivate(): void {}
