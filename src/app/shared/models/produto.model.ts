/**
 * Interface principal de Produto
 * Representa um produto no sistema com todos os dados necessários
 * para listagem, exibição e edição
 */
export interface Produto {
  /** ID único do produto (gerado pelo backend) */
  id?: number;

  /** Nome do produto (obrigatório, mínimo 3 caracteres) */
  nome: string;

  /** Descrição detalhada do produto (obrigatório, mínimo 10 caracteres) */
  descricao: string;

  /** Preço do produto em reais (obrigatório, maior que 0) */
  preco: number;

  /** Quantidade em estoque (obrigatório, não negativo) */
  estoque: number;

  /** Status do produto (ativo/inativo) */
  ativo: boolean;

  /** Data de criação do produto (opcional, preenchida pelo backend) */
  dataCriacao?: Date;

  /** Data da última atualização (opcional, preenchida pelo backend) */
  dataAtualizacao?: Date;
}

/**
 * Interface de dados do formulário de Produto
 * Usada para criação e edição de produtos
 * Não inclui campos como ID e datas (gerenciados pelo backend)
 */
export interface ProdutoFormData {
  /** Nome do produto (obrigatório, mínimo 3 caracteres) */
  nome: string;

  /** Descrição detalhada do produto (obrigatório, mínimo 10 caracteres) */
  descricao: string;

  /** Preço do produto em reais (obrigatório, maior que 0) */
  preco: number;

  /** Quantidade em estoque (obrigatório, não negativo) */
  estoque: number;

  /** Status do produto (ativo/inativo) */
  ativo: boolean;
}

/**
 * Interface para resposta paginada do backend
 * Útil para futuras implementações de paginação
 */
export interface ProdutoPageResponse {
  /** Array de produtos da página */
  conteudo: Produto[];

  /** Número total de produtos */
  totalElementos: number;

  /** Tamanho da página */
  tamanho: number;

  /** Número da página (0-indexed) */
  numero: number;

  /** Total de páginas */
  totalPaginas: number;
}

/**
 * Tipo para status de um produto
 */
export type StatusProduto = 'ativo' | 'inativo';

/**
 * Constantes de validação para Produto
 * Usadas no formulário e na validação de dados
 */
export const PRODUTO_VALIDACAO = {
  nome: {
    minLength: 3,
    maxLength: 100,
  },
  descricao: {
    minLength: 10,
    maxLength: 500,
  },
  preco: {
    min: 0,
    max: 999999.99,
  },
  estoque: {
    min: 0,
    max: 999999,
  },
} as const;
