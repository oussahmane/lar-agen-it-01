<?php

namespace App\Filament\Widgets;

use App\Models\ContactMessage;
use Filament\Widgets\ChartWidget;

class MostRequestedServicesChart extends ChartWidget
{
    protected ?string $heading = 'Most Requested Services';

    protected ?string $description = 'Distribution of customer inquiries by requested service.';

    protected int|string|array $columnSpan = 1;

    protected function getData(): array
    {
        $services = ContactMessage::query()
            ->selectRaw('service, COUNT(*) as total')
            ->whereNotNull('service')
            ->where('service', '!=', '')
            ->groupBy('service')
            ->orderByDesc('total')
            ->get();

        return [
            'datasets' => [
                [
                    'label' => 'Inquiries',
                    'data' => $services->pluck('total')->toArray(),
                    'backgroundColor' => [
                        '#2563EB',
                        '#16A34A',
                        '#F59E0B',
                        '#DC2626',
                        '#9333EA',
                        '#0891B2',
                        '#EA580C',
                    ],
                    'borderColor' => '#FFFFFF',
                    'borderWidth' => 2,
                ],
            ],
            'labels' => $services->pluck('service')->toArray(),
        ];
    }

    protected function getOptions(): array
    {
        return [
            'plugins' => [
                'legend' => [
                    'display' => true,
                    'position' => 'bottom',
                    'labels' => [
                        'color' => '#64748B',
                        'usePointStyle' => true,
                        'padding' => 20,
                    ],
                ],
            ],
        ];
    }

    protected function getType(): string
    {
        return 'doughnut';
    }
}
