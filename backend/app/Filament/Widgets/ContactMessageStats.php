<?php

namespace App\Filament\Widgets;

use App\Models\ContactMessage;
use App\Models\Customer;
use Filament\Widgets\StatsOverviewWidget;
use Filament\Widgets\StatsOverviewWidget\Stat;

class ContactMessageStats extends StatsOverviewWidget
{
    protected int|string|array $columnSpan = 'full';

    protected function getStats(): array
    {
        $totalMessages = ContactMessage::count();

        $newMessages = ContactMessage::where('status', 'new')->count();

        $readMessages = ContactMessage::where('status', 'read')->count();

        $repliedMessages = ContactMessage::where('status', 'replied')->count();

        $archivedMessages = ContactMessage::where('status', 'archived')->count();

        $totalCustomers = Customer::count();

        $returningCustomers = Customer::has('contactMessages', '>', 1)->count();

        $responseRate = $totalMessages > 0
            ? round(($repliedMessages / $totalMessages) * 100, 1)
            : 0;

        return [
            Stat::make('Total inquiries', $totalMessages)
                ->description('All received inquiries')
                ->descriptionIcon('heroicon-m-inbox')
                ->color('primary'),

            Stat::make('New inquiries', $newMessages)
                ->description('Awaiting review')
                ->descriptionIcon('heroicon-m-envelope')
                ->color('info'),

            Stat::make('Read inquiries', $readMessages)
                ->description('Reviewed inquiries')
                ->descriptionIcon('heroicon-m-eye')
                ->color('warning'),

            Stat::make('Replied inquiries', $repliedMessages)
                ->description('Successfully replied')
                ->descriptionIcon('heroicon-m-check-circle')
                ->color('success'),

            Stat::make('Archived inquiries', $archivedMessages)
                ->description('Archived inquiries')
                ->descriptionIcon('heroicon-m-archive-box')
                ->color('gray'),

            Stat::make('Total customers', $totalCustomers)
                ->description('Registered customer records')
                ->descriptionIcon('heroicon-m-users')
                ->color('primary'),

            Stat::make('Returning customers', $returningCustomers)
                ->description('More than one inquiry')
                ->descriptionIcon('heroicon-m-arrow-path')
                ->color('info'),

            Stat::make('Response rate', $responseRate . '%')
                ->description('Inquiries marked as replied')
                ->descriptionIcon('heroicon-m-chart-bar')
                ->color('success'),
        ];
    }
}
