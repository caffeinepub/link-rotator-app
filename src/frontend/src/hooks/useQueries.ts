import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useActor } from './useActor';
import type { Link, LinkInput, RotationMode } from '../backend';

export function useLogin() {
  const { actor } = useActor();

  return useMutation({
    mutationFn: async () => {
      if (!actor) throw new Error('Actor not initialized');
      return actor.login();
    },
  });
}

export function useGetLinks() {
  const { actor, isFetching } = useActor();

  return useQuery<Link[]>({
    queryKey: ['links'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getLinks();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useGetRotationMode() {
  const { actor, isFetching } = useActor();

  return useQuery<RotationMode>({
    queryKey: ['rotationMode'],
    queryFn: async () => {
      if (!actor) return 'random' as RotationMode;
      return actor.getRotationMode();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useAddLink() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (link: LinkInput) => {
      if (!actor) throw new Error('Actor not initialized');
      return actor.addLink(link);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['links'] });
    },
  });
}

export function useUpdateLink() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ id, link }: { id: bigint; link: LinkInput }) => {
      if (!actor) throw new Error('Actor not initialized');
      return actor.updateLink(id, link);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['links'] });
    },
  });
}

export function useDeleteLink() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id: bigint) => {
      if (!actor) throw new Error('Actor not initialized');
      return actor.deleteLink(id);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['links'] });
    },
  });
}

export function useSetRotationMode() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (mode: RotationMode) => {
      if (!actor) throw new Error('Actor not initialized');
      return actor.setRotationMode(mode);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['rotationMode'] });
    },
  });
}
