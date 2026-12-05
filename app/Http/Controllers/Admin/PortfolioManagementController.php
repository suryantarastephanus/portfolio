<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\ContactMessage;
use App\Models\PortfolioComment;
use Illuminate\Http\RedirectResponse;

class PortfolioManagementController extends Controller
{
    public function togglePinComment(PortfolioComment $comment): RedirectResponse
    {
        $comment->update(['is_pinned' => ! $comment->is_pinned]);

        return back();
    }

    public function deleteComment(PortfolioComment $comment): RedirectResponse
    {
        $comment->delete();

        return back();
    }

    public function markMessageRead(ContactMessage $contactMessage): RedirectResponse
    {
        $contactMessage->update(['is_read' => true]);

        return back();
    }

    public function deleteMessage(ContactMessage $contactMessage): RedirectResponse
    {
        $contactMessage->delete();

        return back();
    }
}
