# Plano: Loja online Belnero (banco, checkout Mercado Pago, webhook, redesign)

Todo o site em português do Brasil, valores em BRL.

## Etapa 1 — Banco de dados (Supabase já conectado)

Tabelas, todas com RLS ativado:
- **products**: nome, slug, categoria (kits, perfumes, home_spray, body_splash, difusores), descrição, preço em centavos (vazio = "a definir"), imagens, ativo, estoque, ordem de exibição.
- **product_variants**: produto, nome da opção (ex.: Feminino/Masculino, fragrância, tamanho), preço próprio em centavos (opcional), estoque, ativo.
- **orders**: usuário (opcional), nome, e-mail, telefone, endereço de entrega (CEP, rua, número, complemento, bairro, cidade, UF), total em centavos, status (pendente, pago, cancelado, reembolsado), método de pagamento (cartão/Pix), id do pagamento no Mercado Pago.
- **order_items**: pedido, produto, variante, nome e preço unitário congelados no momento da compra, quantidade.
- **user_roles** (tabela separada) para marcar o dono como administrador.

Regras de acesso:
- Visitantes veem apenas produtos e variantes ativos.
- Cliente logado vê só os próprios pedidos e itens.
- Criar pedido e mudar status: somente o servidor. O navegador nunca escreve em orders/order_items.
- Administrador: cadastra/edita produtos, preços, estoque e vê todos os pedidos.

Catálogo inicial (inserido direto no banco):
- Kit Body Splash + Perfume 50ml (cliente escolhe as fragrâncias) — R$ 112,90, ativo.
- Perfume 50ml + Roll On — Feminino R$ 90,99; Masculino R$ 102,90, ativo.
- Perfume 50ml — Feminino R$ 75,90; Masculino R$ 87,90, ativo.
- Home Spray 200ml — "Flor de Laranjeira & Hortelã" e "Bamboo & Capim Limão": preço a definir, inativo.
- Body Splash 200ml ("Sua essência em cada momento.") — Belina (Exclusive), Olymiea, Pradore, Yarabia, Celestial: preço a definir, inativo.
- Produtos atuais do site (Flor de Ébano, Âmbar Nº 07, Aromas do Essencial, Nuit Dourée, difusores): migrados como "a definir" e inativos, porque os preços hoje exibidos foram criados como exemplo, não vieram de você.

Ponto em aberto: as fragrâncias disponíveis dos perfumes 50ml e do kit não foram informadas. Vou criar a opção Feminino/Masculino agora e deixar a lista de fragrâncias para você cadastrar no painel.

## Etapa 2 — Área administrativa
- Login por e-mail e senha (página /entrar).
- Painel /admin (só administrador): lista e edição de produtos e variantes (preço, estoque, ativo, imagens), lista de pedidos com filtro por status e detalhe do pedido.
- Seu usuário vira administrador depois que você criar a conta (eu aplico o papel pelo banco).
- Cliente pode comprar sem conta; se tiver conta, vê "Meus pedidos".

## Etapa 3 — Checkout com Mercado Pago
Fluxo: carrinho → dados e endereço → escolha cartão ou Pix → confirmação.
- Carrinho salvo no navegador (só ids e quantidades).
- Ao finalizar, o servidor lê preços do banco, confere estoque/ativo, recalcula o total e cria o pedido "pendente".
- **Cartão (crédito/débito)**: Checkout Pro — cliente vai para a página segura do Mercado Pago e volta para a confirmação. Nenhum dado de cartão passa pelo nosso site nem é guardado.
- **Pix**: o servidor gera o pagamento e o site mostra o QR Code e o "copia e cola", verificando o status a cada poucos segundos e com botão "Já paguei".
- Página de confirmação consulta o Mercado Pago no servidor; nunca confia nos parâmetros da URL de retorno.
- Credenciais apenas pelo conector seguro do Mercado Pago no Lovable, nunca no código.

## Etapa 4 — Webhook (confirmação automática)
- Endereço público /api/public/mercadopago-webhook, informado automaticamente em cada pagamento (você não precisa cadastrar no painel do Mercado Pago).
- A notificação só serve de gatilho: o servidor busca o pagamento no Mercado Pago e só marca "pago" se status aprovado e valor/moeda iguais ao pedido. Atualização protegida contra duplicidade; baixa de estoque só uma vez.
- Cancelado/rejeitado/reembolsado atualizam o status conforme o pagamento oficial do pedido.

## Etapa 5 — Redesign inspirado em @_belnero
- Cores: fundo creme quente (#FDF8EE), títulos bordô (#A31D2E) em serifa bold (Lora ou Playfair Display), rótulos sans-serif leve em caixa alta, bege/pedra, dourado nos detalhes, toques pastel (rosa, lilás, azul) nos body splashes.
- Seções da página inicial: Hero com a marca e a flor de lótus, Ideias de presentes (kits), Perfumes, Home Spray, Body Splash, Sobre, Contato.
- Páginas: produto (/produto/slug com escolha de opções), carrinho, checkout, confirmação, meus pedidos, admin.
- Cards com foto grande, preço (ou "Preço a definir" sem botão de compra) e botão Comprar. Mobile-first.
- Imagens: espaços prontos com moldura elegante e marcador "foto em breve"; as imagens vêm do cadastro do produto, então trocar é só enviar a foto no painel ou pelo editor. Sem fotos genéricas de banco de imagens (as atuais geradas serão removidas).

## O que precisa de ação sua
1. **Conectar o Mercado Pago** pelo formulário seguro do Lovable usando as credenciais de teste (Access Token de teste da sua aplicação em mercadopago.com.br/developers).
2. **Criar sua conta** no site (/entrar) e me avisar o e-mail para eu torná-la administradora.
3. **Pix**: a conta Mercado Pago precisa ter uma chave Pix cadastrada; em modo teste o QR não é pagável por app de banco real.
4. **Publicar** o site para o webhook funcionar no endereço publicado (o preview também recebe notificações).
5. **Ir para produção**: trocar no conector a credencial de teste pela de produção e fazer uma compra real de valor baixo; nada de código muda.
6. **Domínio próprio** (opcional): conectar em Configurações > Domínios; os endereços de retorno passam a usá-lo.
7. Enviar fotos reais e as listas de fragrâncias/preços "a definir".

## Riscos
- Notificações do Mercado Pago podem atrasar ou se perder: por isso a confirmação também consulta o pagamento quando o cliente volta ou na tela do Pix.
- Pix em sandbox é limitado; o teste completo do Pix só acontece em produção.
- Estoque: baixa apenas na confirmação do pagamento; dois clientes podem pagar o último item ao mesmo tempo (raro; aparece no painel para tratar manualmente).
- Frete não está no escopo: o total será só dos produtos. Se quiser frete fixo ou por CEP, me diga.
- Fluxo de login com e-mail exige confirmação por e-mail, salvo se você preferir desativar.
- Webhook novo só vale no site publicado depois de publicar.

## Detalhes técnicos
- TanStack Start: leitura pública via server functions com cliente publicável; pedidos e pagamentos em `createServerFn` usando o cliente admin só no servidor; webhook em rota de servidor `/api/public/`.
- Chave de idempotência `pref-/pix-${orderId}-${tentativa}` em cada POST ao Mercado Pago.
- Atualização guardada: `update ... set status='paid', mp_payment_id=$2 where id=$1 and status='pending'`.
- Papéis via `user_roles` + função `has_role` (security definer); rotas admin sob `_authenticated`.
- Testes de regra: cálculo do total no servidor a partir de centavos e validação do pagamento aprovado (valor/moeda).
