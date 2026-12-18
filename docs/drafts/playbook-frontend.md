# Playbook de front-end: RASCUNHO

> Status: rascunho (18/12/2026). Nasce no landing-demos para ser testado na prática. Depois sobe para
> `templates/project_templates/playbooks/` e para as skills.
> Vale do projeto pequeno ao grande: o mesmo desenho escala sem trocar de padrão.

## 1. Princípios

1. **Composição, no estilo shadcn.** Componentes pequenos que se encaixam (`<Card><CardHeader/>…`),
   e não um componente gigante cheio de props (estilo Material UI).
2. **Tela separada da lógica.** O componente de tela só renderiza. Estado, regras e efeitos ficam
   numa *store* (Zustand) ou num *provider* (Context) com hooks.
3. **Referência: o Angular bem feito.** Service com a lógica, template burro, dependência explícita.
   No React:

   | Angular | Aqui |
   |---|---|
   | Service (singleton) | Store Zustand por feature |
   | Service com escopo de componente | Provider (Context) + hook `useX()` |
   | Template | Componente de tela, só JSX |
   | Contêiner de DI | Context, **só quando precisa trocar a implementação** (teste, demo) |

4. **Server first.** Server Components por padrão. `'use client'` só nas folhas interativas.
   Nunca põe `'use client'` na página inteira só para injetar dependência.
5. **Erros como valor.** `Result<T, E>` de `@consolidados/results` do banco até a tela. O `match`
   decide o que renderizar: página, toast ou mensagem.

## 2. Anti-padrões (não fazer)

- **Uma classe ou gateway por método HTTP**, com interface, fábrica e barrel para cada GET.
  Função simples resolve.
- **Fábrica injetando dependências pela prop da página.** Mata Server Components e espalha
  boilerplate. Era um contêiner de DI implementado à mão.
- **Props-hell:** componente com 20 props booleanas (`showHeader`, `variantX`…). Prefira slots
  e composição.
- **Lógica dentro do JSX:** `fetch`, regra de negócio ou formatação pesada no componente de tela.
- **`unwrap()` fora de teste**, mesmo depois de `isOk()`. Use `match`.

## 3. Estrutura (vertical slicing)

```
src/
├── app/                      # rotas (finas: compõem features)
├── components/ui/            # primitivos shadcn (gerados, editáveis)
├── components/<kit>/         # nossas bibliotecas por composição (ex.: motion/, three/)
├── features/<feature>/
│   ├── components/           # telas da feature (só renderizam)
│   ├── store.ts              # Zustand (lógica e estado do cliente)
│   ├── provider.tsx          # opcional: Context quando a lógica tem escopo
│   ├── actions.ts            # 'use server': funções que devolvem WireResult
│   ├── api.ts                # chamadas ao servidor/API + Zod + fromWire
│   ├── schema.ts             # Zod
│   └── index.ts              # API pública da feature
└── lib/                      # utilitários (result-wire, cn…)
```

## 4. Result atravessando servidor e cliente

`Ok`/`Err` são classes com tag `Symbol`. Na fronteira acontece o seguinte:

- `JSON.stringify` perde a tag (`Ok(1)` vira `{"_value":1}`);
- Server Functions e Server Components só serializam **objeto simples**.

Por isso o helper `src/lib/result-wire.ts`:

```ts
// actions.ts
'use server'
export async function subscribe(input: unknown): Promise<WireResult<Lead, SubscribeError>> {
  const parsed = leadSchema.safeParse(input)
  if (!parsed.success) return toWire(Err({ kind: 'invalid_input', issues: parsed.error.issues }))
  return toWire(await leads.create(parsed.data)) // repositório devolve Result
}

// store.ts (cliente)
const result = fromWire(await subscribe(form))
match(result, {
  Ok: () => toast.success('You are on the list'),
  Err: (e) => match(e, { invalid_input: …, duplicate: …, infra: … }),
})
```

Regras:
- Servidor devolve `toWire(result)`; cliente faz `fromWire(wire)` e usa `match`.
- Dado de `fetch` (não confiável): `isWireResult` + Zod em `value`/`error`.
- O erro é um objeto com `kind` (união discriminada), carregando o valor ofensivo e o esperado.
- Decisão de 18/12: helper **local** primeiro, depois sobe para `@consolidados/results` (v0.6).

## 5. Exemplo mínimo: tela e lógica

```tsx
// features/waitlist/store.ts
export const useWaitlist = create<WaitlistState>()((set) => ({
  status: 'idle',
  submit: async (email) => {
    set({ status: 'sending' })
    const r = fromWire(await joinWaitlist({ email }))
    set({ status: match(r, { Ok: () => 'done', Err: () => 'error' }) })
  },
}))

// features/waitlist/components/waitlist-form.tsx  (só renderiza)
export function WaitlistForm() {
  const { status, submit } = useWaitlist()
  return <form action={(fd) => submit(String(fd.get('email')))}>…</form>
}
```

## 6. Bibliotecas de componentes

- **shadcn/ui** (base-nova): primitivos. São copiados para o repo e podem ser editados.
- **Animação:** Motion nos componentes (estilo Aceternity UI); GSAP + ScrollTrigger nas cenas de
  scroll presas (estilo Apple).
- **3D:** React Three Fiber + drei. Modelos em `public/models/`, comprimidos (Draco/meshopt), com
  crédito da licença no rodapé.
- **Layouts do Tailwind:** podem servir de referência visual, mas são reescritos como componentes
  nossos por composição. Não copiamos código pago.

## 7. Animação sem erro de hydration

- O primeiro render do cliente tem que ser **idêntico** ao do servidor. Nada que dependa do navegador
  (`matchMedia`, `window`, hora local, `toLocaleString` com o fuso do aparelho) entra no render inicial.
- Redução de movimento: **não** usar `useReducedMotion()` para escolher props no render. Renderiza
  `initial="hidden"`, lê a preferência num `useEffect` e então anima, ou pula direto para o fim
  (`duration: 0`). Padrão em `features/ledgerloom/components/loom.tsx` (`useEntrance`).
- Atributos que só existem no lado "Server" do diff e que não escrevemos (ex.: `__gcruniqueid`,
  `__gcrremoteframetoken`) são o **navegador** mexendo no HTML (aqui, o Chrome do iOS, para o preenchimento
  automático). Confirmar no Safari e ignorar. **Não** usar `suppressHydrationWarning` para isso: esconderia
  divergências nossas de verdade. Em produção o painel não aparece.
- Testar no celular pela rede (`allowedDevOrigins` no `next.config.ts`) e com "Remover animações"
  ligado no Android.

## 8. Em aberto

- [ ] Testes de tela: Testing Library + provider de teste, ou só e2e (Playwright)?
- [ ] Formulários: React Hook Form ou `useActionState` + Zod puro?
- [ ] Dados do servidor no cliente: TanStack Query, ou Server Components + `revalidate` bastam
      nos sites?
- [ ] Virar skills: `frontend-feature` (cria a pasta da feature) e `result-wire` (padrão de fronteira).
