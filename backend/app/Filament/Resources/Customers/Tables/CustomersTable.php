<?php

namespace App\Filament\Resources\Customers\Tables;

use Filament\Actions\ViewAction;
use Filament\Tables\Columns\TextColumn;
use Filament\Tables\Table;

class CustomersTable
{
    public static function configure(Table $table): Table
    {
        return $table
            ->columns([
                TextColumn::make('name')
                    ->label('Customer')
                    ->searchable()
                    ->sortable()
                    ->weight('bold'),

                TextColumn::make('email')
                    ->label('Email')
                    ->searchable()
                    ->copyable(),

                TextColumn::make('company')
                    ->label('Company')
                    ->searchable()
                    ->placeholder('—'),

                TextColumn::make('phone')
                    ->label('Phone')
                    ->placeholder('—'),

                TextColumn::make('contact_messages_count')
                    ->label('Inquiries')
                    ->sortable(),

                TextColumn::make('latestContactMessage.created_at')
                    ->label('Last inquiry')
                    ->dateTime('d/m/Y H:i')
                    ->placeholder('—'),
            ])
            ->defaultSort('updated_at', 'desc')
            ->recordActions([
                ViewAction::make()
                    ->label('View customer'),
            ])
            ->toolbarActions([]);
    }
}
