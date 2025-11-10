export default function HomePage() {
  return (
    <main className="relative">
      {/* Navbar */}
      <header className="container flex items-center justify-between py-6">
        <div className="flex items-center gap-3">
          <div className="h-8 w-8 rounded-md bg-gradient-to-br from-brand-400 to-emerald-400" />
          <span className="text-lg font-semibold tracking-tight">Agentic</span>
        </div>
        <nav className="hidden gap-6 text-sm/6 text-white/80 sm:flex">
          <a href="#features" className="hover:text-white">Recursos</a>
          <a href="#work" className="hover:text-white">Como funciona</a>
          <a href="#cta" className="hover:text-white">Come?ar</a>
        </nav>
        <div className="flex items-center gap-3">
          <a className="btn-secondary" href="#cta">Entrar</a>
          <a className="btn-primary" href="#cta">Criar conta</a>
        </div>
      </header>

      {/* Hero */}
      <section className="container grid items-center gap-10 py-16 sm:grid-cols-2 sm:py-24">
        <div className="space-y-6">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs text-white/80">
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            Novo: UI moderna com Tailwind
          </span>
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
            Atualiza??es de c?digo e design com velocidade e precis?o
          </h1>
          <p className="text-white/70">
            Modernize seu projeto com uma base Next.js 14, design profissional e boas pr?ticas prontas para deploy na Vercel.
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <a className="btn-primary" href="#cta">Come?ar agora</a>
            <a className="btn-secondary" href="#features">Ver recursos</a>
          </div>
          <div className="grid grid-cols-3 gap-4 pt-6 text-center text-sm/5 text-white/70">
            <div className="card">
              <div className="text-2xl font-semibold text-white">14x</div>
              <div>Mais r?pido</div>
            </div>
            <div className="card">
              <div className="text-2xl font-semibold text-white">99,9%</div>
              <div>Disponibilidade</div>
            </div>
            <div className="card">
              <div className="text-2xl font-semibold text-white">0 config</div>
              <div>Deploy Vercel</div>
            </div>
          </div>
        </div>
        <div className="relative">
          <div className="card">
            <div className="rounded-lg border border-white/10 bg-black/30 p-4">
              <pre className="overflow-x-auto text-xs text-emerald-200/90"><code>{`curl -s https://agentic-6237188e.vercel.app/api/health | jq`}</code></pre>
            </div>
            <div className="mt-4 grid grid-cols-2 gap-3 text-sm/6 text-white/80">
              <div className="rounded-lg border border-white/10 bg-white/5 p-4">
                <div className="text-white">Next.js 14</div>
                <div className="text-white/60">App Router, SEO, Performance</div>
              </div>
              <div className="rounded-lg border border-white/10 bg-white/5 p-4">
                <div className="text-white">Tailwind 3</div>
                <div className="text-white/60">Design limpo e moderno</div>
              </div>
              <div className="rounded-lg border border-white/10 bg-white/5 p-4">
                <div className="text-white">APIs</div>
                <div className="text-white/60">Rotas serverless prontas</div>
              </div>
              <div className="rounded-lg border border-white/10 bg-white/5 p-4">
                <div className="text-white">Vercel</div>
                <div className="text-white/60">CI/CD em produ??o</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="container space-y-10 py-16 sm:py-24">
        <div className="text-center">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Recursos principais</h2>
          <p className="mt-3 text-white/70">Pronto para evoluir seu produto com qualidade e velocidade.</p>
        </div>
        <div className="grid gap-6 sm:grid-cols-3">
          {[
            {
              title: "Arquitetura s?lida",
              desc: "TypeScript estrito, padr?es de projeto e organiza??o clara.",
            },
            {
              title: "UI responsiva",
              desc: "Design moderno, acess?vel e responsivo em todos os dispositivos.",
            },
            {
              title: "Deploy simplificado",
              desc: "Fluxo otimizado para Vercel com zero dor de cabe?a.",
            },
          ].map((f) => (
            <div key={f.title} className="card">
              <div className="mb-2 h-10 w-10 rounded-md bg-gradient-to-br from-brand-400 to-emerald-400" />
              <div className="text-lg font-semibold text-white">{f.title}</div>
              <div className="text-white/70">{f.desc}</div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section id="cta" className="container py-16 sm:py-24">
        <div className="card grid items-center gap-6 sm:grid-cols-2">
          <div>
            <h3 className="text-2xl font-bold">Pronto para atualizar seu projeto?</h3>
            <p className="mt-2 text-white/70">Vamos aplicar melhorias de c?digo e design agora mesmo.</p>
          </div>
          <div className="flex flex-wrap gap-3 sm:justify-end">
            <a className="btn-primary" href="#">Falar com especialista</a>
            <a className="btn-secondary" href="#">Ver exemplos</a>
          </div>
        </div>
      </section>

      <footer className="container border-t border-white/10 py-10 text-sm text-white/60">
        ? {new Date().getFullYear()} Agentic. Todos os direitos reservados.
      </footer>
    </main>
  );
}
