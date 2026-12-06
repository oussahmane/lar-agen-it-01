<?php

namespace App\Filament\Resources\Partners\Schemas;

use Filament\Forms\Components\FileUpload;
use Filament\Forms\Components\Select;
use Filament\Forms\Components\TextInput;
use Filament\Forms\Components\Textarea;
use Filament\Schemas\Components\Section;
use Filament\Schemas\Schema;

class PartnerForm
{
    public static function configure(Schema $schema): Schema
    {
        return $schema->components([

            Section::make('Partner information')
                ->schema([
                    TextInput::make('name')
                        ->label('Partner name')
                        ->required()
                        ->maxLength(255),

                    TextInput::make('slug')
                        ->label('URL slug')
                        ->required()
                        ->unique(ignoreRecord: true)
                        ->maxLength(255),

                    TextInput::make('website_url')
                        ->label('Website URL')
                        ->url()
                        ->maxLength(255),

                    FileUpload::make('logo')
                        ->label('Partner logo')
                        ->image()
                        ->disk('public')
                        ->directory('partners')
                        ->visibility('public')
                        ->imageEditor(false)
                        ->maxSize(5120),
                ])
                ->columns(2),

            Section::make('French description')
                ->schema([
                    Textarea::make('description.fr')
                        ->label('Description (French)')
                        ->rows(4)
                        ->maxLength(1000),
                ]),

            Section::make('Arabic description')
                ->schema([
                    Textarea::make('description.ar')
                        ->label('الوصف بالعربية')
                        ->extraInputAttributes(['dir' => 'rtl'])
                        ->rows(4)
                        ->maxLength(1000),
                ]),

            Section::make('Publication settings')
                ->schema([
                    Select::make('status')
                        ->label('Publication status')
                        ->options([
                            'draft' => 'Draft',
                            'published' => 'Published',
                        ])
                        ->default('draft')
                        ->required(),

                    Select::make('is_featured')
                        ->label('Featured partner')
                        ->options([
                            1 => 'Yes',
                            0 => 'No',
                        ])
                        ->default(0)
                        ->required(),

                    TextInput::make('sort_order')
                        ->label('Display order')
                        ->numeric()
                        ->default(0)
                        ->required(),
                ])
                ->columns(3),
        ]);
    }
}
