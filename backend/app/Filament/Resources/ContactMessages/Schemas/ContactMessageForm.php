<?php

namespace App\Filament\Resources\ContactMessages\Schemas;

use App\Models\ContactMessage;
use Filament\Forms\Components\DateTimePicker;
use Filament\Forms\Components\TextInput;
use Filament\Forms\Components\Select;
use Filament\Forms\Components\Textarea;
use Filament\Schemas\Components\Section;
use Filament\Schemas\Components\View;
use Filament\Schemas\Schema;

class ContactMessageForm
{
    public static function configure(Schema $schema): Schema
    {
        return $schema->components([

            Section::make('Client information')
                ->schema([
                    TextInput::make('name')
                        ->label('Full name')
                        ->disabled(),

                    TextInput::make('email')
                        ->label('Email address')
                        ->disabled(),

                    TextInput::make('company')
                        ->label('Company')
                        ->disabled(),

                    TextInput::make('phone')
                        ->label('Phone')
                        ->disabled(),

                    TextInput::make('service')
                        ->label('Requested service')
                        ->disabled(),

                    TextInput::make('subject')
                        ->label('Subject')
                        ->disabled(),
                ])
                ->columns(2),

            Section::make('Client message')
                ->schema([
                    Textarea::make('message')
                        ->label('Original message')
                        ->rows(8)
                        ->disabled()
                        ->columnSpanFull(),
                ]),

            Section::make('Conversation history')
                ->description('Original customer message and all replies sent by DZ IT.')
                ->schema([
                    View::make('filament.resources.contact-messages.conversation-history')
                        ->viewData(fn (ContactMessage $record): array => [
                            'record' => $record->load('replies.user'),
                        ])
                        ->columnSpanFull(),
                ]),

            Section::make('Administration')
                ->schema([
                    Select::make('status')
                        ->label('Message status')
                        ->options([
                            'new' => 'New',
                            'read' => 'Read',
                            'replied' => 'Replied',
                            'archived' => 'Archived',
                        ])
                        ->required(),

                    DateTimePicker::make('read_at')
                        ->label('Read at')
                        ->disabled(),

                    Textarea::make('admin_notes')
                        ->label('Internal notes')
                        ->rows(4)
                        ->columnSpanFull(),
                ])
                ->columns(2),
        ]);
    }
}
