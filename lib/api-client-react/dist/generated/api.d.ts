import type { QueryKey, UseMutationOptions, UseMutationResult, UseQueryOptions, UseQueryResult } from "@tanstack/react-query";
import type { AdminVerifyInput, AdminVerifyResponse, Build, BuildInput, Component, ComponentSummary, HealthStatus, ListComponentsParams, Prebuilt, PrebuiltInput } from "./api.schemas";
import { customFetch } from "../custom-fetch";
import type { ErrorType, BodyType } from "../custom-fetch";
type AwaitedInput<T> = PromiseLike<T> | T;
type Awaited<O> = O extends AwaitedInput<infer T> ? T : never;
type SecondParameter<T extends (...args: never) => unknown> = Parameters<T>[1];
/**
 * @summary Health check
 */
export declare const getHealthCheckUrl: () => string;
export declare const healthCheck: (options?: RequestInit) => Promise<HealthStatus>;
export declare const getHealthCheckQueryKey: () => readonly ["/api/healthz"];
export declare const getHealthCheckQueryOptions: <TData = Awaited<ReturnType<typeof healthCheck>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof healthCheck>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof healthCheck>>, TError, TData> & {
    queryKey: QueryKey;
};
export type HealthCheckQueryResult = NonNullable<Awaited<ReturnType<typeof healthCheck>>>;
export type HealthCheckQueryError = ErrorType<unknown>;
/**
 * @summary Health check
 */
export declare function useHealthCheck<TData = Awaited<ReturnType<typeof healthCheck>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof healthCheck>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
/**
 * @summary List all PC components
 */
export declare const getListComponentsUrl: (params?: ListComponentsParams) => string;
export declare const listComponents: (params?: ListComponentsParams, options?: RequestInit) => Promise<Component[]>;
export declare const getListComponentsQueryKey: (params?: ListComponentsParams) => readonly ["/api/components", ...ListComponentsParams[]];
export declare const getListComponentsQueryOptions: <TData = Awaited<ReturnType<typeof listComponents>>, TError = ErrorType<unknown>>(params?: ListComponentsParams, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof listComponents>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof listComponents>>, TError, TData> & {
    queryKey: QueryKey;
};
export type ListComponentsQueryResult = NonNullable<Awaited<ReturnType<typeof listComponents>>>;
export type ListComponentsQueryError = ErrorType<unknown>;
/**
 * @summary List all PC components
 */
export declare function useListComponents<TData = Awaited<ReturnType<typeof listComponents>>, TError = ErrorType<unknown>>(params?: ListComponentsParams, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof listComponents>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
/**
 * @summary Get component count summary by category
 */
export declare const getGetComponentsSummaryUrl: () => string;
export declare const getComponentsSummary: (options?: RequestInit) => Promise<ComponentSummary>;
export declare const getGetComponentsSummaryQueryKey: () => readonly ["/api/components/summary"];
export declare const getGetComponentsSummaryQueryOptions: <TData = Awaited<ReturnType<typeof getComponentsSummary>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getComponentsSummary>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof getComponentsSummary>>, TError, TData> & {
    queryKey: QueryKey;
};
export type GetComponentsSummaryQueryResult = NonNullable<Awaited<ReturnType<typeof getComponentsSummary>>>;
export type GetComponentsSummaryQueryError = ErrorType<unknown>;
/**
 * @summary Get component count summary by category
 */
export declare function useGetComponentsSummary<TData = Awaited<ReturnType<typeof getComponentsSummary>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getComponentsSummary>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
/**
 * @summary Get a specific component
 */
export declare const getGetComponentUrl: (id: number) => string;
export declare const getComponent: (id: number, options?: RequestInit) => Promise<Component>;
export declare const getGetComponentQueryKey: (id: number) => readonly [`/api/components/${number}`];
export declare const getGetComponentQueryOptions: <TData = Awaited<ReturnType<typeof getComponent>>, TError = ErrorType<void>>(id: number, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getComponent>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof getComponent>>, TError, TData> & {
    queryKey: QueryKey;
};
export type GetComponentQueryResult = NonNullable<Awaited<ReturnType<typeof getComponent>>>;
export type GetComponentQueryError = ErrorType<void>;
/**
 * @summary Get a specific component
 */
export declare function useGetComponent<TData = Awaited<ReturnType<typeof getComponent>>, TError = ErrorType<void>>(id: number, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getComponent>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
/**
 * @summary List all PC builds
 */
export declare const getListBuildsUrl: () => string;
export declare const listBuilds: (options?: RequestInit) => Promise<Build[]>;
export declare const getListBuildsQueryKey: () => readonly ["/api/builds"];
export declare const getListBuildsQueryOptions: <TData = Awaited<ReturnType<typeof listBuilds>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof listBuilds>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof listBuilds>>, TError, TData> & {
    queryKey: QueryKey;
};
export type ListBuildsQueryResult = NonNullable<Awaited<ReturnType<typeof listBuilds>>>;
export type ListBuildsQueryError = ErrorType<unknown>;
/**
 * @summary List all PC builds
 */
export declare function useListBuilds<TData = Awaited<ReturnType<typeof listBuilds>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof listBuilds>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
/**
 * @summary Create a new PC build
 */
export declare const getCreateBuildUrl: () => string;
export declare const createBuild: (buildInput: BuildInput, options?: RequestInit) => Promise<Build>;
export declare const getCreateBuildMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof createBuild>>, TError, {
        data: BodyType<BuildInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof createBuild>>, TError, {
    data: BodyType<BuildInput>;
}, TContext>;
export type CreateBuildMutationResult = NonNullable<Awaited<ReturnType<typeof createBuild>>>;
export type CreateBuildMutationBody = BodyType<BuildInput>;
export type CreateBuildMutationError = ErrorType<unknown>;
/**
 * @summary Create a new PC build
 */
export declare const useCreateBuild: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof createBuild>>, TError, {
        data: BodyType<BuildInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof createBuild>>, TError, {
    data: BodyType<BuildInput>;
}, TContext>;
/**
 * @summary Get featured/popular PC builds
 */
export declare const getGetFeaturedBuildsUrl: () => string;
export declare const getFeaturedBuilds: (options?: RequestInit) => Promise<Build[]>;
export declare const getGetFeaturedBuildsQueryKey: () => readonly ["/api/builds/featured"];
export declare const getGetFeaturedBuildsQueryOptions: <TData = Awaited<ReturnType<typeof getFeaturedBuilds>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getFeaturedBuilds>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof getFeaturedBuilds>>, TError, TData> & {
    queryKey: QueryKey;
};
export type GetFeaturedBuildsQueryResult = NonNullable<Awaited<ReturnType<typeof getFeaturedBuilds>>>;
export type GetFeaturedBuildsQueryError = ErrorType<unknown>;
/**
 * @summary Get featured/popular PC builds
 */
export declare function useGetFeaturedBuilds<TData = Awaited<ReturnType<typeof getFeaturedBuilds>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getFeaturedBuilds>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
/**
 * @summary Get a specific build
 */
export declare const getGetBuildUrl: (id: number) => string;
export declare const getBuild: (id: number, options?: RequestInit) => Promise<Build>;
export declare const getGetBuildQueryKey: (id: number) => readonly [`/api/builds/${number}`];
export declare const getGetBuildQueryOptions: <TData = Awaited<ReturnType<typeof getBuild>>, TError = ErrorType<void>>(id: number, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getBuild>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof getBuild>>, TError, TData> & {
    queryKey: QueryKey;
};
export type GetBuildQueryResult = NonNullable<Awaited<ReturnType<typeof getBuild>>>;
export type GetBuildQueryError = ErrorType<void>;
/**
 * @summary Get a specific build
 */
export declare function useGetBuild<TData = Awaited<ReturnType<typeof getBuild>>, TError = ErrorType<void>>(id: number, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getBuild>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
/**
 * @summary List all active prebuilt PCs
 */
export declare const getListPrebuiltsUrl: () => string;
export declare const listPrebuilts: (options?: RequestInit) => Promise<Prebuilt[]>;
export declare const getListPrebuiltsQueryKey: () => readonly ["/api/prebuilts"];
export declare const getListPrebuiltsQueryOptions: <TData = Awaited<ReturnType<typeof listPrebuilts>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof listPrebuilts>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof listPrebuilts>>, TError, TData> & {
    queryKey: QueryKey;
};
export type ListPrebuiltsQueryResult = NonNullable<Awaited<ReturnType<typeof listPrebuilts>>>;
export type ListPrebuiltsQueryError = ErrorType<unknown>;
/**
 * @summary List all active prebuilt PCs
 */
export declare function useListPrebuilts<TData = Awaited<ReturnType<typeof listPrebuilts>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof listPrebuilts>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
/**
 * @summary Create a new prebuilt PC (admin only)
 */
export declare const getCreatePrebuiltUrl: () => string;
export declare const createPrebuilt: (prebuiltInput: PrebuiltInput, options?: RequestInit) => Promise<Prebuilt>;
export declare const getCreatePrebuiltMutationOptions: <TError = ErrorType<void>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof createPrebuilt>>, TError, {
        data: BodyType<PrebuiltInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof createPrebuilt>>, TError, {
    data: BodyType<PrebuiltInput>;
}, TContext>;
export type CreatePrebuiltMutationResult = NonNullable<Awaited<ReturnType<typeof createPrebuilt>>>;
export type CreatePrebuiltMutationBody = BodyType<PrebuiltInput>;
export type CreatePrebuiltMutationError = ErrorType<void>;
/**
 * @summary Create a new prebuilt PC (admin only)
 */
export declare const useCreatePrebuilt: <TError = ErrorType<void>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof createPrebuilt>>, TError, {
        data: BodyType<PrebuiltInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof createPrebuilt>>, TError, {
    data: BodyType<PrebuiltInput>;
}, TContext>;
/**
 * @summary Get a specific prebuilt PC
 */
export declare const getGetPrebuiltUrl: (id: number) => string;
export declare const getPrebuilt: (id: number, options?: RequestInit) => Promise<Prebuilt>;
export declare const getGetPrebuiltQueryKey: (id: number) => readonly [`/api/prebuilts/${number}`];
export declare const getGetPrebuiltQueryOptions: <TData = Awaited<ReturnType<typeof getPrebuilt>>, TError = ErrorType<void>>(id: number, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getPrebuilt>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof getPrebuilt>>, TError, TData> & {
    queryKey: QueryKey;
};
export type GetPrebuiltQueryResult = NonNullable<Awaited<ReturnType<typeof getPrebuilt>>>;
export type GetPrebuiltQueryError = ErrorType<void>;
/**
 * @summary Get a specific prebuilt PC
 */
export declare function useGetPrebuilt<TData = Awaited<ReturnType<typeof getPrebuilt>>, TError = ErrorType<void>>(id: number, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getPrebuilt>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
/**
 * @summary Update a prebuilt PC (admin only)
 */
export declare const getUpdatePrebuiltUrl: (id: number) => string;
export declare const updatePrebuilt: (id: number, prebuiltInput: PrebuiltInput, options?: RequestInit) => Promise<Prebuilt>;
export declare const getUpdatePrebuiltMutationOptions: <TError = ErrorType<void>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof updatePrebuilt>>, TError, {
        id: number;
        data: BodyType<PrebuiltInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof updatePrebuilt>>, TError, {
    id: number;
    data: BodyType<PrebuiltInput>;
}, TContext>;
export type UpdatePrebuiltMutationResult = NonNullable<Awaited<ReturnType<typeof updatePrebuilt>>>;
export type UpdatePrebuiltMutationBody = BodyType<PrebuiltInput>;
export type UpdatePrebuiltMutationError = ErrorType<void>;
/**
 * @summary Update a prebuilt PC (admin only)
 */
export declare const useUpdatePrebuilt: <TError = ErrorType<void>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof updatePrebuilt>>, TError, {
        id: number;
        data: BodyType<PrebuiltInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof updatePrebuilt>>, TError, {
    id: number;
    data: BodyType<PrebuiltInput>;
}, TContext>;
/**
 * @summary Delete a prebuilt PC (admin only)
 */
export declare const getDeletePrebuiltUrl: (id: number) => string;
export declare const deletePrebuilt: (id: number, options?: RequestInit) => Promise<void>;
export declare const getDeletePrebuiltMutationOptions: <TError = ErrorType<void>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof deletePrebuilt>>, TError, {
        id: number;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof deletePrebuilt>>, TError, {
    id: number;
}, TContext>;
export type DeletePrebuiltMutationResult = NonNullable<Awaited<ReturnType<typeof deletePrebuilt>>>;
export type DeletePrebuiltMutationError = ErrorType<void>;
/**
 * @summary Delete a prebuilt PC (admin only)
 */
export declare const useDeletePrebuilt: <TError = ErrorType<void>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof deletePrebuilt>>, TError, {
        id: number;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof deletePrebuilt>>, TError, {
    id: number;
}, TContext>;
/**
 * @summary Verify admin password
 */
export declare const getVerifyAdminUrl: () => string;
export declare const verifyAdmin: (adminVerifyInput: AdminVerifyInput, options?: RequestInit) => Promise<AdminVerifyResponse>;
export declare const getVerifyAdminMutationOptions: <TError = ErrorType<void>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof verifyAdmin>>, TError, {
        data: BodyType<AdminVerifyInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof verifyAdmin>>, TError, {
    data: BodyType<AdminVerifyInput>;
}, TContext>;
export type VerifyAdminMutationResult = NonNullable<Awaited<ReturnType<typeof verifyAdmin>>>;
export type VerifyAdminMutationBody = BodyType<AdminVerifyInput>;
export type VerifyAdminMutationError = ErrorType<void>;
/**
 * @summary Verify admin password
 */
export declare const useVerifyAdmin: <TError = ErrorType<void>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof verifyAdmin>>, TError, {
        data: BodyType<AdminVerifyInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof verifyAdmin>>, TError, {
    data: BodyType<AdminVerifyInput>;
}, TContext>;
export {};
//# sourceMappingURL=api.d.ts.map