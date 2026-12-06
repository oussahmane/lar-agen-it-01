<?php

namespace App\Filament\Resources\Services\Schemas;

use Filament\Forms\Components\DateTimePicker;
use Filament\Forms\Components\FileUpload;
use Filament\Forms\Components\TagsInput;
use Filament\Forms\Components\Select;
use Filament\Forms\Components\TextInput;
use Filament\Forms\Components\Textarea;
use Filament\Schemas\Components\Section;
use Filament\Schemas\Schema;
use Filament\Forms\Components\Repeater;


class ServiceForm
{
    public static function configure(Schema $schema): Schema
    {
        return $schema
            ->components([
                Section::make('French content')
                    ->description('French service information')
                    ->schema([
                        TextInput::make('title.fr')
                            ->label('Title')
                            ->required()
                            ->maxLength(255),

                        TextInput::make('excerpt.fr')
                            ->label('Short description')
                            ->maxLength(500),

                        Textarea::make('description.fr')
                            ->label('Full description')
                            ->rows(6),

                        TagsInput::make('features.fr')
                            ->label('Features')
                            ->placeholder('Add a feature')
                            ->splitKeys(['Tab', 'Enter']),

                        TextInput::make('subtitle.fr')
                            ->label('Hero subtitle')
                            ->maxLength(500),

                        Textarea::make('overview.fr')
                            ->label('Overview')
                            ->rows(5),

                        Repeater::make('capabilities.fr')
                            ->label('Areas of expertise')
                            ->schema([
                                TextInput::make('title')
                                    ->label('Title')
                                    ->required(),

                                Textarea::make('description')
                                    ->label('Description')
                                    ->rows(3)
                                    ->required(),
                            ])
                            ->defaultItems(0)
                            ->addActionLabel('Add expertise'),

                        TagsInput::make('benefits.fr')
                            ->label('Benefits')
                            ->placeholder('Add a benefit'),

                        TagsInput::make('keywords.fr')
                            ->label('Keywords')
                            ->placeholder('Add a keyword'),
                    ])
                    ->columns(1),

                Section::make('Arabic content')
                    ->description('Arabic service information')
                    ->schema([
                        TextInput::make('title.ar')
                            ->label('العنوان')
                            ->required()
                            ->maxLength(255),

                        TextInput::make('excerpt.ar')
                            ->label('وصف مختصر')
                            ->maxLength(500),

                        Textarea::make('description.ar')
                            ->label('الوصف الكامل')
                            ->rows(6),

                        TagsInput::make('features.ar')
                            ->label('المميزات')
                            ->placeholder('أضف ميزة')
                            ->splitKeys(['Tab', 'Enter']),

                        TextInput::make('subtitle.ar')
                            ->label('العنوان الفرعي')
                            ->maxLength(500),

                        Textarea::make('overview.ar')
                            ->label('نظرة عامة')
                            ->rows(5),

                        Repeater::make('capabilities.ar')
                            ->label('مجالات الخبرة')
                            ->schema([
                                TextInput::make('title')
                                    ->label('العنوان')
                                    ->required(),

                                Textarea::make('description')
                                    ->label('الوصف')
                                    ->rows(3)
                                    ->required(),
                            ])
                            ->defaultItems(0)
                            ->addActionLabel('إضافة مجال'),

                        TagsInput::make('benefits.ar')
                            ->label('الفوائد')
                            ->placeholder('أضف فائدة'),

                        TagsInput::make('keywords.ar')
                            ->label('الكلمات المفتاحية')
                            ->placeholder('أضف كلمة مفتاحية'),
                    ])
                    ->columns(1),

                Section::make('Service settings')
                    ->schema([
                        TextInput::make('slug')
                            ->required()
                            ->unique(ignoreRecord: true)
                            ->maxLength(255),

                        TextInput::make('icon')
                            ->label('Icon name')
                            ->placeholder('network'),

                            FileUpload::make('cover_image')
                            ->label('Cover image')
                            ->image()
                            ->disk('public')
                            ->directory('services')
                            ->visibility('public')
                            ->imageEditor(false),

                        Select::make('status')
                            ->options([
                                'draft' => 'Draft',
                                'published' => 'Published',
                            ])
                            ->default('draft')
                            ->required(),

                        Select::make('is_featured')
                            ->options([
                                1 => 'Yes',
                                0 => 'No',
                            ])
                            ->default(0)
                            ->required(),

                        TextInput::make('sort_order')
                            ->numeric()
                            ->default(0)
                            ->required(),

                        DateTimePicker::make('published_at'),
                    ])
                    ->columns(2),

                Section::make('SEO - French')
                    ->schema([
                        TextInput::make('seo_title.fr')
                            ->label('SEO title'),

                        Textarea::make('seo_description.fr')
                            ->label('SEO description'),
                    ]),

                Section::make('SEO - Arabic')
                    ->schema([
                        TextInput::make('seo_title.ar')
                            ->label('عنوان SEO'),

                        Textarea::make('seo_description.ar')
                            ->label('وصف SEO'),
                    ]),
            ]);
    }
}
