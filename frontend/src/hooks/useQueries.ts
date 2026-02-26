import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useActor } from './useActor';
import { Perfume, Order, ShippingInfo, OrderItem } from '../backend';

export function useListPerfumes() {
  const { actor, isFetching } = useActor();
  return useQuery<Perfume[]>({
    queryKey: ['perfumes'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listPerfumes();
    },
    enabled: !!actor && !isFetching,
    staleTime: 5 * 60 * 1000,
  });
}

export function useSearchPerfumes(searchTerm: string) {
  const { actor, isFetching } = useActor();
  return useQuery<Perfume[]>({
    queryKey: ['perfumes', 'search', searchTerm],
    queryFn: async () => {
      if (!actor) return [];
      return actor.searchPerfumes(searchTerm);
    },
    enabled: !!actor && !isFetching && searchTerm.length > 0,
  });
}

export function usePlaceOrder() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation<Order, Error, { items: OrderItem[]; shipping: ShippingInfo; totalAmount: bigint }>({
    mutationFn: async ({ items, shipping, totalAmount }) => {
      if (!actor) throw new Error('Actor not initialized');
      return actor.placeOrder(items, shipping, totalAmount);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['orders'] });
    },
  });
}

export function useGetOrder(orderId: bigint | null) {
  const { actor, isFetching } = useActor();
  return useQuery<Order | null>({
    queryKey: ['order', orderId?.toString()],
    queryFn: async () => {
      if (!actor || orderId === null) return null;
      return actor.getOrder(orderId);
    },
    enabled: !!actor && !isFetching && orderId !== null,
  });
}
