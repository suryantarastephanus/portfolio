import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../../../wayfinder'
/**
* @see \App\Http\Controllers\Admin\PortfolioManagementController::togglePinComment
 * @see app/Http/Controllers/Admin/PortfolioManagementController.php:12
 * @route '/admin/comments/{comment}/pin'
 */
export const togglePinComment = (args: { comment: number | { id: number } } | [comment: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: togglePinComment.url(args, options),
    method: 'patch',
})

togglePinComment.definition = {
    methods: ["patch"],
    url: '/admin/comments/{comment}/pin',
} satisfies RouteDefinition<["patch"]>

/**
* @see \App\Http\Controllers\Admin\PortfolioManagementController::togglePinComment
 * @see app/Http/Controllers/Admin/PortfolioManagementController.php:12
 * @route '/admin/comments/{comment}/pin'
 */
togglePinComment.url = (args: { comment: number | { id: number } } | [comment: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { comment: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { comment: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    comment: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        comment: typeof args.comment === 'object'
                ? args.comment.id
                : args.comment,
                }

    return togglePinComment.definition.url
            .replace('{comment}', parsedArgs.comment.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\PortfolioManagementController::togglePinComment
 * @see app/Http/Controllers/Admin/PortfolioManagementController.php:12
 * @route '/admin/comments/{comment}/pin'
 */
togglePinComment.patch = (args: { comment: number | { id: number } } | [comment: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: togglePinComment.url(args, options),
    method: 'patch',
})

    /**
* @see \App\Http\Controllers\Admin\PortfolioManagementController::togglePinComment
 * @see app/Http/Controllers/Admin/PortfolioManagementController.php:12
 * @route '/admin/comments/{comment}/pin'
 */
    const togglePinCommentForm = (args: { comment: number | { id: number } } | [comment: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: togglePinComment.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'PATCH',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Admin\PortfolioManagementController::togglePinComment
 * @see app/Http/Controllers/Admin/PortfolioManagementController.php:12
 * @route '/admin/comments/{comment}/pin'
 */
        togglePinCommentForm.patch = (args: { comment: number | { id: number } } | [comment: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: togglePinComment.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'PATCH',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
    
    togglePinComment.form = togglePinCommentForm
/**
* @see \App\Http\Controllers\Admin\PortfolioManagementController::deleteComment
 * @see app/Http/Controllers/Admin/PortfolioManagementController.php:19
 * @route '/admin/comments/{comment}'
 */
export const deleteComment = (args: { comment: number | { id: number } } | [comment: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: deleteComment.url(args, options),
    method: 'delete',
})

deleteComment.definition = {
    methods: ["delete"],
    url: '/admin/comments/{comment}',
} satisfies RouteDefinition<["delete"]>

/**
* @see \App\Http\Controllers\Admin\PortfolioManagementController::deleteComment
 * @see app/Http/Controllers/Admin/PortfolioManagementController.php:19
 * @route '/admin/comments/{comment}'
 */
deleteComment.url = (args: { comment: number | { id: number } } | [comment: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { comment: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { comment: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    comment: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        comment: typeof args.comment === 'object'
                ? args.comment.id
                : args.comment,
                }

    return deleteComment.definition.url
            .replace('{comment}', parsedArgs.comment.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\PortfolioManagementController::deleteComment
 * @see app/Http/Controllers/Admin/PortfolioManagementController.php:19
 * @route '/admin/comments/{comment}'
 */
deleteComment.delete = (args: { comment: number | { id: number } } | [comment: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: deleteComment.url(args, options),
    method: 'delete',
})

    /**
* @see \App\Http\Controllers\Admin\PortfolioManagementController::deleteComment
 * @see app/Http/Controllers/Admin/PortfolioManagementController.php:19
 * @route '/admin/comments/{comment}'
 */
    const deleteCommentForm = (args: { comment: number | { id: number } } | [comment: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: deleteComment.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'DELETE',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Admin\PortfolioManagementController::deleteComment
 * @see app/Http/Controllers/Admin/PortfolioManagementController.php:19
 * @route '/admin/comments/{comment}'
 */
        deleteCommentForm.delete = (args: { comment: number | { id: number } } | [comment: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: deleteComment.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'DELETE',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
    
    deleteComment.form = deleteCommentForm
/**
* @see \App\Http\Controllers\Admin\PortfolioManagementController::markMessageRead
 * @see app/Http/Controllers/Admin/PortfolioManagementController.php:26
 * @route '/admin/messages/{contactMessage}/read'
 */
export const markMessageRead = (args: { contactMessage: number | { id: number } } | [contactMessage: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: markMessageRead.url(args, options),
    method: 'patch',
})

markMessageRead.definition = {
    methods: ["patch"],
    url: '/admin/messages/{contactMessage}/read',
} satisfies RouteDefinition<["patch"]>

/**
* @see \App\Http\Controllers\Admin\PortfolioManagementController::markMessageRead
 * @see app/Http/Controllers/Admin/PortfolioManagementController.php:26
 * @route '/admin/messages/{contactMessage}/read'
 */
markMessageRead.url = (args: { contactMessage: number | { id: number } } | [contactMessage: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { contactMessage: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { contactMessage: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    contactMessage: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        contactMessage: typeof args.contactMessage === 'object'
                ? args.contactMessage.id
                : args.contactMessage,
                }

    return markMessageRead.definition.url
            .replace('{contactMessage}', parsedArgs.contactMessage.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\PortfolioManagementController::markMessageRead
 * @see app/Http/Controllers/Admin/PortfolioManagementController.php:26
 * @route '/admin/messages/{contactMessage}/read'
 */
markMessageRead.patch = (args: { contactMessage: number | { id: number } } | [contactMessage: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: markMessageRead.url(args, options),
    method: 'patch',
})

    /**
* @see \App\Http\Controllers\Admin\PortfolioManagementController::markMessageRead
 * @see app/Http/Controllers/Admin/PortfolioManagementController.php:26
 * @route '/admin/messages/{contactMessage}/read'
 */
    const markMessageReadForm = (args: { contactMessage: number | { id: number } } | [contactMessage: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: markMessageRead.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'PATCH',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Admin\PortfolioManagementController::markMessageRead
 * @see app/Http/Controllers/Admin/PortfolioManagementController.php:26
 * @route '/admin/messages/{contactMessage}/read'
 */
        markMessageReadForm.patch = (args: { contactMessage: number | { id: number } } | [contactMessage: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: markMessageRead.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'PATCH',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
    
    markMessageRead.form = markMessageReadForm
/**
* @see \App\Http\Controllers\Admin\PortfolioManagementController::deleteMessage
 * @see app/Http/Controllers/Admin/PortfolioManagementController.php:33
 * @route '/admin/messages/{contactMessage}'
 */
export const deleteMessage = (args: { contactMessage: number | { id: number } } | [contactMessage: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: deleteMessage.url(args, options),
    method: 'delete',
})

deleteMessage.definition = {
    methods: ["delete"],
    url: '/admin/messages/{contactMessage}',
} satisfies RouteDefinition<["delete"]>

/**
* @see \App\Http\Controllers\Admin\PortfolioManagementController::deleteMessage
 * @see app/Http/Controllers/Admin/PortfolioManagementController.php:33
 * @route '/admin/messages/{contactMessage}'
 */
deleteMessage.url = (args: { contactMessage: number | { id: number } } | [contactMessage: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { contactMessage: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { contactMessage: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    contactMessage: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        contactMessage: typeof args.contactMessage === 'object'
                ? args.contactMessage.id
                : args.contactMessage,
                }

    return deleteMessage.definition.url
            .replace('{contactMessage}', parsedArgs.contactMessage.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\PortfolioManagementController::deleteMessage
 * @see app/Http/Controllers/Admin/PortfolioManagementController.php:33
 * @route '/admin/messages/{contactMessage}'
 */
deleteMessage.delete = (args: { contactMessage: number | { id: number } } | [contactMessage: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: deleteMessage.url(args, options),
    method: 'delete',
})

    /**
* @see \App\Http\Controllers\Admin\PortfolioManagementController::deleteMessage
 * @see app/Http/Controllers/Admin/PortfolioManagementController.php:33
 * @route '/admin/messages/{contactMessage}'
 */
    const deleteMessageForm = (args: { contactMessage: number | { id: number } } | [contactMessage: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: deleteMessage.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'DELETE',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Admin\PortfolioManagementController::deleteMessage
 * @see app/Http/Controllers/Admin/PortfolioManagementController.php:33
 * @route '/admin/messages/{contactMessage}'
 */
        deleteMessageForm.delete = (args: { contactMessage: number | { id: number } } | [contactMessage: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: deleteMessage.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'DELETE',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
    
    deleteMessage.form = deleteMessageForm
const PortfolioManagementController = { togglePinComment, deleteComment, markMessageRead, deleteMessage }

export default PortfolioManagementController