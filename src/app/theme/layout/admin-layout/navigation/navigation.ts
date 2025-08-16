import { DASHBOARD_PATH } from 'src/app/app-config';

export interface NavigationItem {
  id: string;
  title: string;
  type: 'item' | 'collapse' | 'group';
  translate?: string;
  icon?: string;
  hidden?: boolean;
  url?: string;
  classes?: string;
  groupClasses?: string;
  exactMatch?: boolean;
  external?: boolean;
  target?: boolean;
  breadcrumbs?: boolean;
  children?: NavigationItem[];
  link?: string;
  description?: string;
  path?: string;
  role?: string[];
  disabled?: boolean;
  isMainParent?: boolean; // specify if item is main parent
}

export const NavigationItems: NavigationItem[] = [
  {
    id: 'Dashboard',
    title: 'Departamentos',
    type: 'group',
    classes: 'first-group',

    url: DASHBOARD_PATH,
    children: [
      {
        id: 'default',
        title: 'Painel | Agenda',
        type: 'item',
        icon: 'calendar',
        url: DASHBOARD_PATH,
        breadcrumbs: false,
      },
      {
        id: 'Secretaria',
        title: 'Secretaria',
        type: 'collapse',
        icon: 'idcard',
        groupClasses: 'arrow-edge',

        children: [
          {
            id: 'membro',
            title: 'Membros',
            type: 'item',
            url: '/pessoas',
            breadcrumbs: true,
          },
          {
            id: 'carta',
            title: 'Carta',
            type: 'item',
            url: '/cartas',
            breadcrumbs: false,
          },
          {
            id: 'caso',
            title: 'Tratamento de Caso',
            type: 'item',
            url: '/casos',
            breadcrumbs: false,
          },
          {
            id: 'batismo',
            title: 'Batismo',
            type: 'item',
            url: '/batismo',
            breadcrumbs: false,
          },
          {
            id: 'escala',
            title: 'Escalas',
            type: 'item',
            url: '/escalas',
            breadcrumbs: false,
          },
          {
            id: 'ambiente',
            title: 'Ambiente',
            type: 'item',
            url: '/ambientes',
            breadcrumbs: false,
          },
          {
            id: 'reunião',
            title: 'Reunião',
            type: 'item',
            url: '/casos',
            breadcrumbs: false,
          },
        ],
      },
      {
        id: 'ebd',
        title: 'Escola Dominical',
        type: 'collapse',
        icon: 'read',
        groupClasses: 'arrow-edge',

        children: [
          {
            id: 'lancamento',
            title: 'Lançamantos',
            type: 'item',
            url: '/lancamantos',
            breadcrumbs: true,
          },
          {
            id: 'matricula-aluno',
            title: 'Matrícula Aluno',
            type: 'item',
            url: '/cartas',
            breadcrumbs: false,
          },
          {
            id: 'matricula-professor',
            title: 'Matrícula Professor',
            type: 'item',
            url: '/cartas',
            breadcrumbs: false,
          },
          {
            id: 'classe',
            title: 'Classes',
            type: 'item',
            url: '/classes',
            breadcrumbs: false,
          },
        ],
      },
      {
        id: 'cadastro',
        title: 'Cadastro',
        type: 'collapse',
        icon: 'database',
        groupClasses: 'arrow-edge',

        children: [
          {
            id: 'igreja',
            title: 'Igrejas',
            type: 'item',
            url: '/igrejas',
            breadcrumbs: true,
          },
          {
            id: 'titulo-ministerial',
            title: 'Título Ministerial',
            type: 'item',
            url: '/titulos',
            breadcrumbs: false,
          },
          {
            id: 'disciplina',
            title: 'Disciplina',
            type: 'item',
            url: '/disciplinas',
            breadcrumbs: false,
          },
          {
            id: 'modelo-documento',
            title: 'Modelo Documentos',
            type: 'item',
            url: '/modelodocs',
            breadcrumbs: false,
          },
          {
            id: 'cargo',
            title: 'Cargos',
            type: 'item',
            url: '/cargos',
            breadcrumbs: false,
          },
          {
            id: 'cargo-departamento',
            title: 'Cargos Departamentos',
            type: 'item',
            url: '/casos',
            breadcrumbs: false,
          },
        ],
      },
      {
        id: 'forms',
        title: 'Forms',
        type: 'collapse',
        icon: 'database',
        children: [
          {
            id: 'forms-element',
            title: 'Forms Elements',
            type: 'collapse',
            icon: 'file-text',
            children: [
              {
                id: 'form-basic',
                title: 'Form-basic',
                type: 'item',
                url: '/form-basic',
              },
              {
                id: 'forms-layouts',
                title: 'Forms-layouts',
                type: 'item',
                url: '/forms-layouts',
              },
            ],
          },
        ],
      },
    ],
  },
];
