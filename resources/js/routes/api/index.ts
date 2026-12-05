import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition } from './../../wayfinder'
/**
* @see \App\Http\Controllers\HealthController::__invoke
 * @see app/Http/Controllers/HealthController.php:15
 * @route '/api/health'
 */
export const health = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: health.url(options),
    method: 'get',
})

health.definition = {
    methods: ["get","head"],
    url: '/api/health',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\HealthController::__invoke
 * @see app/Http/Controllers/HealthController.php:15
 * @route '/api/health'
 */
health.url = (options?: RouteQueryOptions) => {
    return health.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\HealthController::__invoke
 * @see app/Http/Controllers/HealthController.php:15
 * @route '/api/health'
 */
health.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: health.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\HealthController::__invoke
 * @see app/Http/Controllers/HealthController.php:15
 * @route '/api/health'
 */
health.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: health.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\HealthController::__invoke
 * @see app/Http/Controllers/HealthController.php:15
 * @route '/api/health'
 */
    const healthForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: health.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\HealthController::__invoke
 * @see app/Http/Controllers/HealthController.php:15
 * @route '/api/health'
 */
        healthForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: health.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\HealthController::__invoke
 * @see app/Http/Controllers/HealthController.php:15
 * @route '/api/health'
 */
        healthForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: health.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    health.form = healthForm
/**
 * @see routes/web.php:15
 * @route '/api/version'
 */
export const version = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: version.url(options),
    method: 'get',
})

version.definition = {
    methods: ["get","head"],
    url: '/api/version',
} satisfies RouteDefinition<["get","head"]>

/**
 * @see routes/web.php:15
 * @route '/api/version'
 */
version.url = (options?: RouteQueryOptions) => {
    return version.definition.url + queryParams(options)
}

/**
 * @see routes/web.php:15
 * @route '/api/version'
 */
version.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: version.url(options),
    method: 'get',
})
/**
 * @see routes/web.php:15
 * @route '/api/version'
 */
version.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: version.url(options),
    method: 'head',
})

    /**
 * @see routes/web.php:15
 * @route '/api/version'
 */
    const versionForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: version.url(options),
        method: 'get',
    })

            /**
 * @see routes/web.php:15
 * @route '/api/version'
 */
        versionForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: version.url(options),
            method: 'get',
        })
            /**
 * @see routes/web.php:15
 * @route '/api/version'
 */
        versionForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: version.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    version.form = versionForm
const api = {
    health: Object.assign(health, health),
version: Object.assign(version, version),
}

export default api