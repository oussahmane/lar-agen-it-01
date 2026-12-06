<?php

namespace App\Filament\Resources\Customers\Schemas;

use Filament\Infolists\Components\RepeatableEntry;
use Filament\Infolists\Components\TextEntry;
use Filament\Schemas\Components\Section;
use Filament\Schemas\Schema;

class CustomerInfolist
{
    public static function configure(Schema $schema): Schema
    {
        return $schema->components([

            Section::make('Customer information')
                ->schema([
                    TextEntry::make('name')
                        ->label('Full name'),

                    TextEntry::make('email')
                        ->label('Email')
                        ->copyable(),

                    TextEntry::make('company')
                        ->label('Company')
                        ->placeholder('Not provided'),

                    TextEntry::make('phone')
                        ->label('Phone')
                        ->placeholder('Not provided'),

                    TextEntry::make('created_at')
                        ->label('Customer since')
                        ->dateTime('d/m/Y H:i'),
                ])
                ->columns(2),

            Section::make('Customer statistics')
                ->schema([
                    TextEntry::make('contact_messages_count')
                        ->label('Total inquiries'),

                    TextEntry::make('latestContactMessage.created_at')
                        ->label('Last inquiry')
                        ->dateTime('d/m/Y H:i')
                        ->placeholder('No inquiries'),
                ])
                ->columns(2),

            Section::make('Contact history')
                ->description('All inquiries submitted by this customer.')
                ->schema([
                    RepeatableEntry::make('contactMessages')
                        ->label('')
                        ->schema([
                            TextEntry::make('subject')
                                ->label('Subject')
                                ->placeholder('No subject'),

                            TextEntry::make('service')
                                ->label('Requested service'),

                            TextEntry::make('status')
                                ->label('Status')
                                ->badge(),

                            TextEntry::make('created_at')
                                ->label('Received')
                                ->dateTime('d/m/Y H:i'),

                            TextEntry::make('message')
                                ->label('Customer message')
                                ->columnSpanFull(),

                            RepeatableEntry::make('replies')
                                ->label('DZ IT replies')
                                ->schema([
                                    TextEntry::make('subject')
                                        ->label('Subject'),

                                    TextEntry::make('status')
                                        ->label('Delivery status')
                                        ->badge(),

                                    TextEntry::make('sent_at')
                                        ->label('Sent at')
                                        ->dateTime('d/m/Y H:i')
                                        ->placeholder('Not sent'),

                                    TextEntry::make('body')
                                        ->label('Reply')
                                        ->columnSpanFull(),
                                ])
                                ->columnSpanFull(),
                        ])
                        ->columnSpanFull(),
                ]),
        ]);
    }
}
