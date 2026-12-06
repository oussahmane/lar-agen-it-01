<?php

namespace App\Filament\Resources\ContactMessages\Tables;

use App\Models\ContactMessage;
use Filament\Actions\Action;
use Filament\Actions\BulkActionGroup;
use Filament\Actions\DeleteBulkAction;
use Filament\Actions\EditAction;
use Filament\Actions\ViewAction;
use Filament\Tables\Columns\TextColumn;
use Filament\Tables\Filters\SelectFilter;
use Filament\Tables\Table;

class ContactMessagesTable
{
    public static function configure(Table $table): Table
    {
        return $table
            ->columns([
                TextColumn::make('name')
                    ->label('Client')
                    ->searchable()
                    ->sortable()
                    ->weight(fn (ContactMessage $record) =>
                        $record->status === 'new' ? 'bold' : 'normal'
                    )
                    ->description(fn (ContactMessage $record) =>
                        $record->status === 'new' ? 'Unread message' : null
                    ),

                TextColumn::make('email')
                    ->label('Email')
                    ->searchable(),

                TextColumn::make('company')
                    ->label('Company')
                    ->searchable()
                    ->placeholder('—'),

                TextColumn::make('phone')
                    ->label('Phone')
                    ->searchable()
                    ->placeholder('—'),

                TextColumn::make('service')
                    ->label('Requested service')
                    ->searchable(),

                TextColumn::make('subject')
                    ->label('Subject')
                    ->searchable()
                    ->placeholder('No subject'),

                TextColumn::make('status')
                    ->badge()
                    ->color(fn (string $state): string => match ($state) {
                        'new' => 'info',
                        'read' => 'warning',
                        'replied' => 'success',
                        'archived' => 'gray',
                        default => 'gray',
                    }),

                TextColumn::make('created_at')
                    ->label('Received')
                    ->dateTime('d/m/Y H:i')
                    ->sortable(),
            ])
            ->filters([
                SelectFilter::make('status')
                    ->options([
                        'new' => 'New',
                        'read' => 'Read',
                        'replied' => 'Replied',
                        'archived' => 'Archived',
                    ]),
            ])
            ->defaultSort('created_at', 'desc')
            ->recordActions([
                Action::make('markAsRead')
                    ->label('Mark as read')
                    ->color('warning')
                    ->visible(fn (ContactMessage $record) =>
                        $record->status === 'new'
                    )
                    ->action(fn (ContactMessage $record) =>
                        $record->update([
                            'status' => 'read',
                            'read_at' => $record->read_at ?? now(),
                        ])
                    )
                    ->successNotificationTitle('Message marked as read'),

                Action::make('markAsReplied')
                    ->label('Mark as replied')
                    ->color('success')
                    ->visible(fn (ContactMessage $record) =>
                        in_array($record->status, ['new', 'read'], true)
                    )
                    ->action(fn (ContactMessage $record) =>
                        $record->update([
                            'status' => 'replied',
                            'read_at' => $record->read_at ?? now(),
                        ])
                    )
                    ->successNotificationTitle('Message marked as replied'),

                Action::make('archive')
                    ->label('Archive')
                    ->color('gray')
                    ->visible(fn (ContactMessage $record) =>
                        $record->status !== 'archived'
                    )
                    ->action(fn (ContactMessage $record) =>
                        $record->update([
                            'status' => 'archived',
                            'read_at' => $record->read_at ?? now(),
                        ])
                    )
                    ->successNotificationTitle('Message archived'),

                ViewAction::make(),
                EditAction::make(),
            ])
            ->toolbarActions([
                BulkActionGroup::make([
                    DeleteBulkAction::make(),
                ]),
            ]);
    }
}
