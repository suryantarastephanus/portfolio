import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../../wayfinder'
/**
* @see \App\Http\Controllers\PortfolioController::index
 * @see app/Http/Controllers/PortfolioController.php:16
 * @route '/'
 */
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\PortfolioController::index
 * @see app/Http/Controllers/PortfolioController.php:16
 * @route '/'
 */
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\PortfolioController::index
 * @see app/Http/Controllers/PortfolioController.php:16
 * @route '/'
 */
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\PortfolioController::index
 * @see app/Http/Controllers/PortfolioController.php:16
 * @route '/'
 */
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\PortfolioController::index
 * @see app/Http/Controllers/PortfolioController.php:16
 * @route '/'
 */
    const indexForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: index.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\PortfolioController::index
 * @see app/Http/Controllers/PortfolioController.php:16
 * @route '/'
 */
        indexForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: index.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\PortfolioController::index
 * @see app/Http/Controllers/PortfolioController.php:16
 * @route '/'
 */
        indexForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: index.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    index.form = indexForm
/**
* @see \App\Http\Controllers\PortfolioController::show
 * @see app/Http/Controllers/PortfolioController.php:47
 * @route '/projects/{project}'
 */
export const show = (args: { project: string | { slug: string } } | [project: string | { slug: string } ] | string | { slug: string }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: show.url(args, options),
    method: 'get',
})

show.definition = {
    methods: ["get","head"],
    url: '/projects/{project}',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\PortfolioController::show
 * @see app/Http/Controllers/PortfolioController.php:47
 * @route '/projects/{project}'
 */
show.url = (args: { project: string | { slug: string } } | [project: string | { slug: string } ] | string | { slug: string }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { project: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'slug' in args) {
            args = { project: args.slug }
        }
    
    if (Array.isArray(args)) {
        args = {
                    project: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        project: typeof args.project === 'object'
                ? args.project.slug
                : args.project,
                }

    return show.definition.url
            .replace('{project}', parsedArgs.project.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\PortfolioController::show
 * @see app/Http/Controllers/PortfolioController.php:47
 * @route '/projects/{project}'
 */
show.get = (args: { project: string | { slug: string } } | [project: string | { slug: string } ] | string | { slug: string }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: show.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\PortfolioController::show
 * @see app/Http/Controllers/PortfolioController.php:47
 * @route '/projects/{project}'
 */
show.head = (args: { project: string | { slug: string } } | [project: string | { slug: string } ] | string | { slug: string }, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: show.url(args, options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\PortfolioController::show
 * @see app/Http/Controllers/PortfolioController.php:47
 * @route '/projects/{project}'
 */
    const showForm = (args: { project: string | { slug: string } } | [project: string | { slug: string } ] | string | { slug: string }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: show.url(args, options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\PortfolioController::show
 * @see app/Http/Controllers/PortfolioController.php:47
 * @route '/projects/{project}'
 */
        showForm.get = (args: { project: string | { slug: string } } | [project: string | { slug: string } ] | string | { slug: string }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: show.url(args, options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\PortfolioController::show
 * @see app/Http/Controllers/PortfolioController.php:47
 * @route '/projects/{project}'
 */
        showForm.head = (args: { project: string | { slug: string } } | [project: string | { slug: string } ] | string | { slug: string }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: show.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    show.form = showForm
/**
* @see \App\Http\Controllers\PortfolioController::storeComment
 * @see app/Http/Controllers/PortfolioController.php:61
 * @route '/comments'
 */
export const storeComment = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: storeComment.url(options),
    method: 'post',
})

storeComment.definition = {
    methods: ["post"],
    url: '/comments',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\PortfolioController::storeComment
 * @see app/Http/Controllers/PortfolioController.php:61
 * @route '/comments'
 */
storeComment.url = (options?: RouteQueryOptions) => {
    return storeComment.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\PortfolioController::storeComment
 * @see app/Http/Controllers/PortfolioController.php:61
 * @route '/comments'
 */
storeComment.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: storeComment.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\PortfolioController::storeComment
 * @see app/Http/Controllers/PortfolioController.php:61
 * @route '/comments'
 */
    const storeCommentForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: storeComment.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\PortfolioController::storeComment
 * @see app/Http/Controllers/PortfolioController.php:61
 * @route '/comments'
 */
        storeCommentForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: storeComment.url(options),
            method: 'post',
        })
    
    storeComment.form = storeCommentForm
/**
* @see \App\Http\Controllers\PortfolioController::storeContact
 * @see app/Http/Controllers/PortfolioController.php:79
 * @route '/contact'
 */
export const storeContact = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: storeContact.url(options),
    method: 'post',
})

storeContact.definition = {
    methods: ["post"],
    url: '/contact',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\PortfolioController::storeContact
 * @see app/Http/Controllers/PortfolioController.php:79
 * @route '/contact'
 */
storeContact.url = (options?: RouteQueryOptions) => {
    return storeContact.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\PortfolioController::storeContact
 * @see app/Http/Controllers/PortfolioController.php:79
 * @route '/contact'
 */
storeContact.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: storeContact.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\PortfolioController::storeContact
 * @see app/Http/Controllers/PortfolioController.php:79
 * @route '/contact'
 */
    const storeContactForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: storeContact.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\PortfolioController::storeContact
 * @see app/Http/Controllers/PortfolioController.php:79
 * @route '/contact'
 */
        storeContactForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: storeContact.url(options),
            method: 'post',
        })
    
    storeContact.form = storeContactForm
const PortfolioController = { index, show, storeComment, storeContact }

export default PortfolioController