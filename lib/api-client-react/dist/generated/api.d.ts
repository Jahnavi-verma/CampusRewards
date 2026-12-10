import type { QueryKey, UseMutationOptions, UseMutationResult, UseQueryOptions, UseQueryResult } from '@tanstack/react-query';
import type { HealthStatus, RecyclingItemsInfo, RecyclingStats, SubmissionDto, SubmissionInput, UserDto } from './api.schemas';
import { customFetch } from '../custom-fetch';
import type { ErrorType, BodyType } from '../custom-fetch';
type AwaitedInput<T> = PromiseLike<T> | T;
type Awaited<O> = O extends AwaitedInput<infer T> ? T : never;
type SecondParameter<T extends (...args: never) => unknown> = Parameters<T>[1];
export declare const getHealthCheckUrl: () => string;
/**
 * @summary Health check
 */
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
export declare const getGetLeaderboardUrl: () => string;
/**
 * @summary Top 20 users by points
 */
export declare const getLeaderboard: (options?: RequestInit) => Promise<UserDto[]>;
export declare const getGetLeaderboardQueryKey: () => readonly ["/api/users/leaderboard"];
export declare const getGetLeaderboardQueryOptions: <TData = Awaited<ReturnType<typeof getLeaderboard>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getLeaderboard>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof getLeaderboard>>, TError, TData> & {
    queryKey: QueryKey;
};
export type GetLeaderboardQueryResult = NonNullable<Awaited<ReturnType<typeof getLeaderboard>>>;
export type GetLeaderboardQueryError = ErrorType<unknown>;
/**
 * @summary Top 20 users by points
 */
export declare function useGetLeaderboard<TData = Awaited<ReturnType<typeof getLeaderboard>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getLeaderboard>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
export declare const getGetMyProfileUrl: () => string;
/**
 * @summary Current user profile
 */
export declare const getMyProfile: (options?: RequestInit) => Promise<UserDto>;
export declare const getGetMyProfileQueryKey: () => readonly ["/api/users/me"];
export declare const getGetMyProfileQueryOptions: <TData = Awaited<ReturnType<typeof getMyProfile>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getMyProfile>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof getMyProfile>>, TError, TData> & {
    queryKey: QueryKey;
};
export type GetMyProfileQueryResult = NonNullable<Awaited<ReturnType<typeof getMyProfile>>>;
export type GetMyProfileQueryError = ErrorType<unknown>;
/**
 * @summary Current user profile
 */
export declare function useGetMyProfile<TData = Awaited<ReturnType<typeof getMyProfile>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getMyProfile>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
export declare const getGetRecyclingItemsUrl: () => string;
/**
 * @summary Available recyclable item types
 */
export declare const getRecyclingItems: (options?: RequestInit) => Promise<RecyclingItemsInfo>;
export declare const getGetRecyclingItemsQueryKey: () => readonly ["/api/recycling/items"];
export declare const getGetRecyclingItemsQueryOptions: <TData = Awaited<ReturnType<typeof getRecyclingItems>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getRecyclingItems>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof getRecyclingItems>>, TError, TData> & {
    queryKey: QueryKey;
};
export type GetRecyclingItemsQueryResult = NonNullable<Awaited<ReturnType<typeof getRecyclingItems>>>;
export type GetRecyclingItemsQueryError = ErrorType<unknown>;
/**
 * @summary Available recyclable item types
 */
export declare function useGetRecyclingItems<TData = Awaited<ReturnType<typeof getRecyclingItems>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getRecyclingItems>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
export declare const getGetRecyclingStatsUrl: () => string;
/**
 * @summary Campus-wide recycling statistics
 */
export declare const getRecyclingStats: (options?: RequestInit) => Promise<RecyclingStats>;
export declare const getGetRecyclingStatsQueryKey: () => readonly ["/api/recycling/stats"];
export declare const getGetRecyclingStatsQueryOptions: <TData = Awaited<ReturnType<typeof getRecyclingStats>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getRecyclingStats>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof getRecyclingStats>>, TError, TData> & {
    queryKey: QueryKey;
};
export type GetRecyclingStatsQueryResult = NonNullable<Awaited<ReturnType<typeof getRecyclingStats>>>;
export type GetRecyclingStatsQueryError = ErrorType<unknown>;
/**
 * @summary Campus-wide recycling statistics
 */
export declare function useGetRecyclingStats<TData = Awaited<ReturnType<typeof getRecyclingStats>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getRecyclingStats>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
export declare const getGetRecentSubmissionsUrl: () => string;
/**
 * @summary Recent recycling submissions across campus
 */
export declare const getRecentSubmissions: (options?: RequestInit) => Promise<SubmissionDto[]>;
export declare const getGetRecentSubmissionsQueryKey: () => readonly ["/api/recycling/recent"];
export declare const getGetRecentSubmissionsQueryOptions: <TData = Awaited<ReturnType<typeof getRecentSubmissions>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getRecentSubmissions>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof getRecentSubmissions>>, TError, TData> & {
    queryKey: QueryKey;
};
export type GetRecentSubmissionsQueryResult = NonNullable<Awaited<ReturnType<typeof getRecentSubmissions>>>;
export type GetRecentSubmissionsQueryError = ErrorType<unknown>;
/**
 * @summary Recent recycling submissions across campus
 */
export declare function useGetRecentSubmissions<TData = Awaited<ReturnType<typeof getRecentSubmissions>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getRecentSubmissions>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
export declare const getSubmitRecyclingUrl: () => string;
/**
 * @summary Submit a recycling action
 */
export declare const submitRecycling: (submissionInput: SubmissionInput, options?: RequestInit) => Promise<SubmissionDto>;
export declare const getSubmitRecyclingMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof submitRecycling>>, TError, {
        data: BodyType<SubmissionInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof submitRecycling>>, TError, {
    data: BodyType<SubmissionInput>;
}, TContext>;
export type SubmitRecyclingMutationResult = NonNullable<Awaited<ReturnType<typeof submitRecycling>>>;
export type SubmitRecyclingMutationBody = BodyType<SubmissionInput>;
export type SubmitRecyclingMutationError = ErrorType<unknown>;
/**
* @summary Submit a recycling action
*/
export declare const useSubmitRecycling: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof submitRecycling>>, TError, {
        data: BodyType<SubmissionInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof submitRecycling>>, TError, {
    data: BodyType<SubmissionInput>;
}, TContext>;
export {};
//# sourceMappingURL=api.d.ts.map