<?php

namespace App\Filament\Widgets;

use App\Models\ContactMessage;
use Carbon\Carbon;
use Filament\Widgets\StatsOverviewWidget;
use Filament\Widgets\StatsOverviewWidget\Stat;
use Illuminate\Database\Eloquent\Builder;

class ResponsePerformanceStats extends StatsOverviewWidget
{
    protected int|string|array $columnSpan = 'full';

    protected function getStats(): array
    {
        $totalMessages = ContactMessage::count();

        $respondedMessages = ContactMessage::whereHas(
            'replies',
            fn (Builder $query) => $query
                ->where('status', 'sent')
                ->whereNotNull('sent_at')
        )->count();

        $pendingMessages = ContactMessage::whereIn('status', [
            'new',
            'read',
        ])->count();

        $responseRate = $totalMessages > 0
            ? round(($respondedMessages / $totalMessages) * 100, 1)
            : 0;

        $messagesWithResponses = ContactMessage::query()
            ->whereHas(
                'replies',
                fn (Builder $query) => $query
                    ->where('status', 'sent')
                    ->whereNotNull('sent_at')
                    ->whereColumn(
                        'contact_message_replies.sent_at',
                        '>=',
                        'contact_messages.created_at'
                    )
            )
            ->withMin([
                'replies as first_response_at' => fn (Builder $query) => $query
                    ->where('status', 'sent')
                    ->whereNotNull('sent_at')
                    ->whereColumn(
                        'sent_at',
                        '>=',
                        'contact_messages.created_at'
                    ),
            ], 'sent_at')
            ->get();

        $responseTimes = $messagesWithResponses
            ->map(fn ($message) => Carbon::parse($message->created_at)
                ->diffInSeconds(Carbon::parse($message->first_response_at)));

        $averageSeconds = $responseTimes->isNotEmpty()
            ? $responseTimes->avg()
            : null;

        $averageResponseTime = match (true) {
            $averageSeconds === null => 'N/A',
            $averageSeconds < 60 => round($averageSeconds) . ' sec',
            $averageSeconds < 3600 => round($averageSeconds / 60, 1) . ' min',
            $averageSeconds < 86400 => round($averageSeconds / 3600, 1) . ' hours',
            default => round($averageSeconds / 86400, 1) . ' days',
        };

        return [
            Stat::make('Response rate', $responseRate . '%')
                ->description('Inquiries with a successful reply')
                ->descriptionIcon('heroicon-m-chart-bar')
                ->color('success'),

            Stat::make('Average first response', $averageResponseTime)
                ->description('Time until first successful reply')
                ->descriptionIcon('heroicon-m-clock')
                ->color('primary'),

            Stat::make('Pending inquiries', $pendingMessages)
                ->description('New and read inquiries awaiting a reply')
                ->descriptionIcon('heroicon-m-clock')
                ->color('warning'),

            Stat::make('Responded inquiries', $respondedMessages)
                ->description('Inquiries with at least one sent reply')
                ->descriptionIcon('heroicon-m-check-circle')
                ->color('success'),
        ];
    }
}
