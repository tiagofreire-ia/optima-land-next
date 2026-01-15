import { Agent, Automation, Service, Testimonial } from '@/types';

export const SERVICES: Service[] = [
    {
        title: 'Chatbots Inteligentes',
        desc: 'Automação de atendimento, vendas e suporte com assistentes virtuais que entendem e respondem em linguagem natural.',
        icon: '🤖',
    },
    {
        title: 'Automação de Processos',
        desc: 'Otimize tarefas repetitivas, desde a gestão de documentos até a coordenação de agendas e propostas comerciais.',
        icon: '📊',
    },
    {
        title: 'Consultoria Estratégica',
        desc: 'Analisamos seu negócio para identificar as melhores oportunidades de automação e traçar um plano de implementação eficaz.',
        icon: '💡',
    },
];

export const AI_AGENTS: Agent[] = [
    { title: 'Agente de Atendimento', desc: 'Resolve dúvidas, abre chamados e oferece suporte 24/7 aos seus clientes.', icon: '💬' },
    { title: 'Agente de Vendas (SDR)', desc: 'Qualifica leads, agenda reuniões e nutre prospects automaticamente.', icon: '📈' },
    { title: 'Agente de RH', desc: 'Faz a triagem de currículos, agenda entrevistas e responde dúvidas de candidatos.', icon: '👥' },
    { title: 'Agente Financeiro', desc: 'Auxilia na gestão de contas a pagar/receber e na geração de relatórios.', icon: '💰' },
];

export const AUTOMATIONS: Automation[] = [
    {
        icon: '📧',
        title: 'Automação de Email Marketing',
        desc: 'Envio automático de campanhas segmentadas, acompanhamento de engajamento e nutrição de leads com inteligência.',
        features: ['Segmentação automática', 'A/B Testing', 'Relatórios detalhados'],
    },
    {
        icon: '📋',
        title: 'Gestão de Documentos',
        desc: 'Processamento inteligente de PDFs, extração de dados, organização e arquivamento automático de documentos.',
        features: ['OCR avançado', 'Classificação automática', 'Backup seguro'],
    },
    {
        icon: '📅',
        title: 'Agendamento Inteligente',
        desc: 'Coordenação automática de reuniões, confirmação de presença e envio de lembretes aos participantes.',
        features: ['Sincronização de calendários', 'Zona horária adaptável', 'Notificações smart'],
    },
    {
        icon: '💬',
        title: 'Chatbot WhatsApp',
        desc: 'Atendimento automático via WhatsApp, resposta a dúvidas frequentes e agendamento de consultas.',
        features: ['Respostas em tempo real', 'Integração com CRM', 'Escalação automática'],
    },
    {
        icon: '📊',
        title: 'Relatórios Automáticos',
        desc: 'Geração diária de relatórios consolidados, dashboards em tempo real e insights baseados em dados.',
        features: ['Múltiplas fontes', 'Visualizações customizáveis', 'Alertas inteligentes'],
    },
    {
        icon: '🔗',
        title: 'Integrações Workflow',
        desc: 'Conecte suas ferramentas favoritas com automações que sincronizam dados e elimina trabalho manual.',
        features: ['50+ integrações', 'Fluxos complexos', 'Sem código necessário'],
    },
];

export const TESTIMONIALS: Testimonial[] = [
    {
        quote: 'A Óptima IA transformou nosso atendimento. O chatbot resolve 80% das solicitações sem intervenção humana. Incrível!',
        name: 'Joana Silva',
        role: 'CEO, InovaTech',
        image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop&crop=faces',
        companyIcon: '⚡',
    },
    {
        quote: 'O processo de automação de propostas economizou dezenas de horas do nosso time comercial. Recomendo fortemente.',
        name: 'Marcos Andrade',
        role: 'Diretor de Vendas, Vende+',
        image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=faces',
        companyIcon: '📈',
    },
    {
        quote: 'A consultoria foi um divisor de águas. Identificamos gargalos que nem sabíamos que existiam. O ROI foi imediato.',
        name: 'Carla Souza',
        role: 'Gerente de Operações, LogFácil',
        image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&h=150&fit=crop&crop=faces',
        companyIcon: '🚚',
    },
];

export const HERO_CONTENT = {
    title: 'Automatize seu Negócio com',
    titleHighlight: 'Inteligência Artificial',
    subtitle: [
        'Transformamos processos complexos em operações eficientes.',
        'Reduzimos seus custos e otimizamos seu tempo.',
        'Conectamos tecnologia de ponta à rotina da sua empresa.',
    ],
    cta: 'Quero otimizar minha empresa',
    stats: [
        { number: '500+', label: 'Clientes Satisfeitos' },
        { number: '2M+', label: 'Horas Economizadas' },
        { number: '85%', label: 'Aumento de Eficiência' },
    ],
};


// Note: We need to handle icons differently for constants if we want to keep this pure TS. 
// For now, let's keep icons in the component or use string identifiers. 
// Given the previous pattern, we used strings or JSX. Let's use JSX in constants for simplicity in this project structure, 
// ensuring we import React. Or better, let's keep the content pure and map icons in the component.

export const METHODOLOGY_STEPS = [
    {
        title: 'Diagnóstico',
        desc: 'Mapeamos seus processos atuais e identificamos gargalos operacionais.',
        iconName: 'Search',
    },
    {
        title: 'Estratégia',
        desc: 'Desenhamos a arquitetura da solução ideal para o seu negócio.',
        iconName: 'Map',
    },
    {
        title: 'Construção',
        desc: 'Desenvolvimento ágil e integração com seus sistemas existentes.',
        iconName: 'Code',
    },
    {
        title: 'Entrega',
        desc: 'Testes rigorosos, validação e treinamento completo da sua equipe.',
        iconName: 'Rocket',
    },
    {
        title: 'Evolução',
        desc: 'Monitoramento contínuo e otimizações para escalar resultados.',
        iconName: 'BarChart3',
    },
];
