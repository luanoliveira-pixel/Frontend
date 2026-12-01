'use client';

import { useCallback, useEffect, useState } from 'react';

/**
 * Lista de animais/sensores/piquetes separada em Ativos e Arquivados (?situacao=ativo|inativo),
 * com a reativação dos arquivados. Cada troca de aba, reativação ou arquivamento busca a lista
 * de novo no backend, então as duas abas nunca mostram dado velho.
 *
 * @param {(situacao: 'ativo' | 'inativo') => Promise<Array<{ id: string }>>} listar
 *   precisa ser estável (função de módulo), senão a lista é buscada a cada render
 * @param {(item: object) => Promise<unknown>} reativar
 */
export function useListaPorSituacao(listar, reativar) {
  const [situacao, setSituacaoAtual] = useState('ativo');
  const [itens, setItens] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [versao, setVersao] = useState(0);
  const [reativandoId, setReativandoId] = useState(null);
  // { tipo: 'sucesso' | 'erro', texto } do último arquivamento/reativação
  const [aviso, setAviso] = useState(null);

  useEffect(() => {
    let ativo = true;
    setLoading(true);
    setError('');
    listar(situacao)
      .then((lista) => ativo && setItens(lista))
      .catch((err) => ativo && setError(err.message))
      .finally(() => ativo && setLoading(false));
    return () => {
      ativo = false;
    };
  }, [listar, situacao, versao]);

  const recarregar = useCallback(() => setVersao((v) => v + 1), []);

  const setSituacao = useCallback((nova) => {
    setSituacaoAtual(nova);
    setAviso(null);
  }, []);

  const reativarItem = useCallback(
    async (item, rotulo) => {
      setReativandoId(item.id);
      setAviso(null);
      try {
        await reativar(item);
        setAviso({ tipo: 'sucesso', texto: `${rotulo} reativado e de volta em Ativos.` });
        recarregar();
      } catch (err) {
        setAviso({ tipo: 'erro', texto: `Não foi possível reativar: ${err.message}` });
      } finally {
        setReativandoId(null);
      }
    },
    [reativar, recarregar]
  );

  const aoArquivar = useCallback(
    (rotulo) => {
      setAviso({
        tipo: 'sucesso',
        texto: `${rotulo} arquivado. Para desfazer, reative na aba Arquivados.`,
      });
      recarregar();
    },
    [recarregar]
  );

  return {
    situacao,
    setSituacao,
    itens,
    loading,
    error,
    reativar: reativarItem,
    reativandoId,
    aviso,
    aoArquivar,
  };
}
