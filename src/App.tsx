import { useState } from 'react';
import { Symbol } from './components/Symbol';
import { Button } from './components/Button';
import { IconButton } from './components/IconButton';
import { Badge, StatusDot } from './components/Badge';
import { Alert, Toast } from './components/Alert';
import { Field, Input, Textarea, Select, Checkbox, Radio, Switch } from './components/Field';
import { KpiCard } from './components/Card';
import { DataTable, type Column } from './components/Table';
import { Sidebar, NavItem, NavGroup, Tabs, Breadcrumb, Pagination } from './components/Nav';
import { PromptComposer, SuggestedPrompt } from './components/ai/PromptComposer';
import { AIResponse, Cite, ThinkingDots } from './components/ai/AIResponse';

const pipelines = [
  { name: 'vendas-diario-br', status: 'success' as const, rows: '1.204.882', duration: '4m 12s' },
  { name: 'estoque-realtime', status: 'warning' as const, rows: '88.401', duration: '1h 02m' },
  { name: 'marketing-attr', status: 'error' as const, rows: '—', duration: '—' },
];

const columns: Column<(typeof pipelines)[number]>[] = [
  { key: 'name', header: 'Pipeline', render: (r) => r.name },
  {
    key: 'status',
    header: 'Status',
    render: (r) => (
      <StatusDot
        variant={r.status}
        label={r.status === 'success' ? 'Sucesso' : r.status === 'warning' ? 'Atraso' : 'Falha'}
      />
    ),
  },
  { key: 'rows', header: 'Linhas', align: 'right', render: (r) => r.rows },
  { key: 'duration', header: 'Duração', align: 'right', render: (r) => r.duration },
];

function Section({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} className="border-t border-border-default px-8 py-14 first:border-t-0 first:pt-4">
      <h2 className="mb-6 font-display text-xl font-extrabold">{title}</h2>
      <div className="flex flex-col gap-10">{children}</div>
    </section>
  );
}

function Demo({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="rounded-lg border border-border-default bg-surface-primary p-7">
      <span className="mb-4 block font-mono text-[10px] uppercase tracking-wide text-fg-muted">{label}</span>
      {children}
    </div>
  );
}

export default function App() {
  const [tab, setTab] = useState('Visão geral');
  const [notify, setNotify] = useState(true);

  return (
    <div className="mx-auto max-w-5xl">
      <header className="flex items-center gap-3 px-8 pt-10 pb-6">
        <Symbol size={28} />
        <div>
          <div className="font-display text-base font-black">NODRA</div>
          <div className="font-mono text-[10px] tracking-widest text-fg-muted">PRODUCT DESIGN SYSTEM — LIVE GALLERY</div>
        </div>
      </header>

      <Section id="actions" title="Ações">
        <Demo label="Button — variantes">
          <div className="flex flex-wrap items-center gap-3">
            <Button variant="primary">Criar pipeline</Button>
            <Button variant="secondary">Exportar</Button>
            <Button variant="tertiary">Ver detalhes</Button>
            <Button variant="ghost">Cancelar</Button>
            <Button variant="destructive">Excluir dataset</Button>
            <Button variant="ai">✦ Aplicar sugestão</Button>
            <Button variant="primary" loading>Salvando</Button>
            <Button variant="primary" disabled>Desabilitado</Button>
          </div>
        </Demo>
        <Demo label="Tamanhos & IconButton">
          <div className="flex items-center gap-3">
            <Button size="sm">Small</Button>
            <Button size="md">Medium</Button>
            <Button size="lg">Large</Button>
            <IconButton aria-label="Adicionar">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" className="h-4 w-4"><path d="M12 5v14M5 12h14" /></svg>
            </IconButton>
          </div>
        </Demo>
      </Section>

      <Section id="forms" title="Formulários">
        <Demo label="Campos">
          <div className="flex flex-wrap gap-5">
            <Field label="Nome do pipeline" required helper="Usado como identificador único">
              <Input placeholder="ex: vendas-diario-br" />
            </Field>
            <Field label="Endpoint da API" error="Use https:// — conexão insegura recusada">
              <Input invalid defaultValue="http://sem-https" />
            </Field>
            <Field label="Frequência">
              <Select defaultValue="hora">
                <option value="hora">A cada hora</option>
                <option value="dia">Diária</option>
                <option value="manual">Manual</option>
              </Select>
            </Field>
            <Field label="Descrição">
              <Textarea rows={2} placeholder="Opcional" />
            </Field>
          </div>
        </Demo>
        <Demo label="Checkbox · Radio · Switch">
          <div className="flex items-center gap-6 text-[13px]">
            <label className="flex items-center gap-2"><Checkbox defaultChecked /> Notificar por e-mail</label>
            <label className="flex items-center gap-2"><Radio name="visibility" defaultChecked /> Público</label>
            <label className="flex items-center gap-2"><Radio name="visibility" /> Privado</label>
            <label className="flex items-center gap-2">Ativo <Switch checked={notify} onChange={setNotify} aria-label="Ativo" /></label>
          </div>
        </Demo>
      </Section>

      <Section id="nav" title="Navegação">
        <Demo label="Sidebar">
          <Sidebar>
            <NavItem active icon={<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75"><rect x="3" y="3" width="7" height="7" /><rect x="14" y="3" width="7" height="7" /><rect x="3" y="14" width="7" height="7" /><rect x="14" y="14" width="7" height="7" /></svg>}>Visão geral</NavItem>
            <NavItem icon={<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75"><path d="M4 19V5a2 2 0 012-2h8l6 6v10a2 2 0 01-2 2H6a2 2 0 01-2-2z" /></svg>}>Datasets</NavItem>
            <NavGroup>Inteligência</NavGroup>
            <NavItem icon={<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75"><path d="M12 2l2.4 6.6L21 11l-6.6 2.4L12 20l-2.4-6.6L3 11l6.6-2.4z" /></svg>}>Workspace de IA</NavItem>
          </Sidebar>
        </Demo>
        <Demo label="Breadcrumb · Tabs · Paginação">
          <div className="flex flex-col gap-5">
            <Breadcrumb items={['Datasets', 'vendas-br', 'Configurações']} />
            <Tabs items={['Visão geral', 'Schema', 'Execuções', 'Permissões']} active={tab} onChange={setTab} />
            <Pagination page={1} totalPages={12} />
          </div>
        </Demo>
      </Section>

      <Section id="data" title="Dados">
        <Demo label="KPI cards">
          <div className="grid grid-cols-3 gap-3">
            <KpiCard label="Receita — 30d" value="R$ 482K" trend={{ value: '12,4%', positive: true }} />
            <KpiCard label="Custo de processamento" value="R$ 8.120" trend={{ value: '3,1%', positive: false }} />
            <KpiCard label="Pipelines com falha" value="2" trend={{ value: '40%', positive: true }} />
          </div>
        </Demo>
        <Demo label="Tabela">
          <DataTable columns={columns} rows={pipelines} />
        </Demo>
        <Demo label="Badges de status">
          <div className="flex flex-wrap gap-2.5">
            <Badge variant="success">Ativo</Badge>
            <Badge variant="warning">Em revisão</Badge>
            <Badge variant="error">Falha</Badge>
            <Badge variant="info">Novo</Badge>
            <Badge variant="neutral">Rascunho</Badge>
            <Badge variant="ai">✦ Gerado por IA</Badge>
          </div>
        </Demo>
      </Section>

      <Section id="feedback" title="Feedback">
        <Demo label="Alerts">
          <div className="flex flex-col gap-2.5">
            <Alert variant="success" title="Pipeline publicado">vendas-diario-br está ativo e rodando a cada hora.</Alert>
            <Alert variant="warning" title="Schema mudou">3 colunas novas detectadas na última execução.</Alert>
            <Alert variant="error" title="Falha de conexão">Não foi possível autenticar no endpoint.</Alert>
          </div>
        </Demo>
        <Demo label="Toast">
          <Toast>Dashboard duplicado com sucesso.</Toast>
        </Demo>
      </Section>

      <Section id="ai" title="Componentes de IA">
        <Demo label="Prompt composer">
          <PromptComposer contextTag="lakehouse-vendas · gpt" />
        </Demo>
        <Demo label="Suggested prompts">
          <div className="flex flex-wrap gap-2">
            <SuggestedPrompt>Resuma as vendas da semana</SuggestedPrompt>
            <SuggestedPrompt>Por que o pipeline atrasou?</SuggestedPrompt>
          </div>
        </Demo>
        <Demo label="AI Response">
          <AIResponse meta="2,1s · gpt" sources={[{ id: 1, name: 'vendas-br.região' }, { id: 2, name: 'schema-log' }]}>
            <p>
              A queda de 8% em vendas-br concentra-se na região Sul<Cite id={1} /> e coincide com uma mudança de
              schema no dia 12<Cite id={2} />.
            </p>
          </AIResponse>
        </Demo>
        <Demo label="Thinking state">
          <ThinkingDots />
        </Demo>
      </Section>

      <Section id="brand" title="Símbolo">
        <Demo label="Colorways">
          <div className="flex flex-wrap gap-3">
            <div className="flex h-20 w-20 items-center justify-center rounded-lg" style={{ background: '#C6FF00' }}>
              <Symbol bg="#C6FF00" fg="#0B0D0E" size={36} />
            </div>
            <div className="flex h-20 w-20 items-center justify-center rounded-lg" style={{ background: '#0B0D0E' }}>
              <Symbol bg="#0B0D0E" fg="#C6FF00" size={36} />
            </div>
            <div className="flex h-20 w-20 items-center justify-center rounded-lg" style={{ background: '#0E2A2B' }}>
              <Symbol bg="#0E2A2B" fg="#F3ECD9" size={36} />
            </div>
            <div className="flex h-20 w-20 items-center justify-center rounded-lg" style={{ background: '#7A2BFF' }}>
              <Symbol bg="#7A2BFF" fg="#F3ECD9" size={36} />
            </div>
          </div>
        </Demo>
      </Section>

      <footer className="px-8 py-12 font-mono text-[11px] text-fg-muted">
        NODRA · PRODUCT DESIGN SYSTEM · V1.0 — ver README.md para a especificação completa
      </footer>
    </div>
  );
}
