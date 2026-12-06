<?php

namespace App\Filament\Widgets;

use App\Models\ContactMessage;
use Carbon\Carbon;
use Illuminate\Support\Facades\DB;
use Filament\Widgets\ChartWidget;

class MonthlyInquiriesChart extends ChartWidget
{
    protected ?string $heading = 'Monthly Inquiries';

    protected ?string $description = 'Number of inquiries received over the last 12 months.';

    protected int|string|array $columnSpan = 'full';

    protected function getData(): array
    {
        $startDate = now()->startOfMonth()->subMonths(11);
        $endDate = now()->endOfMonth();

        $results = ContactMessage::query()
            ->whereBetween('created_at', [$startDate, $endDate])
            ->selectRaw("DATE_TRUNC('month', created_at) AS month")
            ->selectRaw('COUNT(*) AS total')
            ->groupByRaw("DATE_TRUNC('month', created_at)")
            ->orderByRaw("DATE_TRUNC('month', created_at)")
            ->get()
            ->keyBy(fn ($item) => Carbon::parse($item->month)->format('Y-m'));

        $labels = [];
        $data = [];

        for ($i = 0; $i < 12; $i++) {
            $month = $startDate->copy()->addMonths($i);
            $key = $month->format('Y-m');

            $labels[] = $month->locale('fr')->translatedFormat('M Y');
            $data[] = (int) ($results->get($key)?->total ?? 0);
        }

        return [
            'datasets' => [
                [
                    'label' => 'Inquiries',
                    'data' => $data,
                    'borderColor' => '#16A34A',
                    'backgroundColor' => 'rgba(22, 163, 74, 0.12)',
                    'fill' => true,
                    'tension' => 0.35,
                ],
            ],
            'labels' => $labels,
        ];
    }

    protected function getType(): string
    {
        return 'line';
    }
}
