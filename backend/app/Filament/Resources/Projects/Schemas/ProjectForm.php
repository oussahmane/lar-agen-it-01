<?php
namespace App\Filament\Resources\Projects\Schemas;

use App\Models\Service;
use Filament\Forms\Components\DatePicker;
use Filament\Forms\Components\DateTimePicker;
use Filament\Forms\Components\FileUpload;
use Filament\Forms\Components\Select;
use Filament\Forms\Components\TextInput;
use Filament\Forms\Components\Textarea;
use Filament\Schemas\Components\Section;
use Filament\Schemas\Schema;
use Filament\Forms\Components\Repeater;

class ProjectForm
{
    public static function configure(Schema $schema): Schema
    {
        return $schema->components([

            // French content
            Section::make('French content')
                ->description('French project information')
                ->schema([
                    TextInput::make('title.fr')
                        ->label('Project title')
                        ->required()
                        ->maxLength(255),

                    TextInput::make('excerpt.fr')
                        ->label('Short description')
                        ->maxLength(500),

                    Textarea::make('description.fr')
                        ->label('Full description')
                        ->rows(6),
                ])
                ->columns(1),

            // Arabic content
            Section::make('Arabic content')
                ->description('Arabic project information')
                ->schema([
                    TextInput::make('title.ar')
                        ->label('عنوان المشروع')
                        ->extraInputAttributes(['dir' => 'rtl'])
                        ->required()
                        ->maxLength(255),

                    TextInput::make('excerpt.ar')
                        ->label('وصف مختصر')
                        ->extraInputAttributes(['dir' => 'rtl'])
                        ->maxLength(500),

                    Textarea::make('description.ar')
                        ->label('الوصف الكامل')
                        ->extraInputAttributes(['dir' => 'rtl'])
                        ->rows(6),
                ])
                ->columns(1),

            // Project information
            Section::make('Project information')
                ->schema([
                    TextInput::make('slug')
                        ->label('URL slug')
                        ->required()
                        ->unique(ignoreRecord: true)
                        ->maxLength(255),

                    TextInput::make('client_name')
                        ->label('Client name')
                        ->maxLength(255),

                    TextInput::make('location')
                        ->label('Location')
                        ->maxLength(255),

                    DatePicker::make('completion_date')
                        ->label('Completion date'),

                    Select::make('services')
                        ->label('Related services')
                        ->multiple()
                        ->relationship(
                            name: 'services',
                            titleAttribute: 'slug',
                        )
                        ->getOptionLabelFromRecordUsing(
                            fn (Service $record): string =>
                                $record->getTranslation('title', 'fr'),
                        )
                        ->searchable()
                        ->preload(),

                    FileUpload::make('cover_image')
                        ->label('Cover image')
                        ->image()
                        ->disk('public')
                        ->directory('projects')
                        ->visibility('public')
                        ->imageEditor(false)
                        ->maxSize(5120),
                ])
                ->columns(2),


            // Project gallery
            Section::make('Project gallery')
                ->description('Upload and organize multiple project images')
                ->schema([
                    Repeater::make('images')
                        ->label('Gallery images')
                        ->relationship()
                        ->schema([
                            FileUpload::make('image_path')
                                ->label('Image')
                                ->image()
                                ->disk('public')
                                ->directory('projects/gallery')
                                ->visibility('public')
                                ->imageEditor(false)
                                ->required(),

                            TextInput::make('alt_text.fr')
                                ->label('Alt text (French)')
                                ->maxLength(255),

                            TextInput::make('alt_text.ar')
                                ->label('النص البديل')
                                ->extraInputAttributes(['dir' => 'rtl'])
                                ->maxLength(255),

                            TextInput::make('caption.fr')
                                ->label('Caption (French)')
                                ->maxLength(500),

                            TextInput::make('caption.ar')
                                ->label('الوصف')
                                ->extraInputAttributes(['dir' => 'rtl'])
                                ->maxLength(500),
                        ])
                        ->columns(2)
                        ->orderColumn('sort_order')
                        ->reorderableWithButtons()
                        ->addActionLabel('Add gallery image')
                        ->collapsible()
                        ->defaultItems(0),
                ]),





            // Publication settings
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
                        ->label('Featured project')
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

                    DateTimePicker::make('published_at')
                        ->label('Publication date'),
                ])
                ->columns(2),

            // French SEO
            Section::make('SEO - French')
                ->schema([
                    TextInput::make('seo_title.fr')
                        ->label('SEO title (French)')
                        ->maxLength(255),

                    Textarea::make('seo_description.fr')
                        ->label('SEO description (French)')
                        ->rows(3),
                ]),

            // Arabic SEO
            Section::make('SEO - Arabic')
                ->schema([
                    TextInput::make('seo_title.ar')
                        ->label('عنوان SEO')
                        ->extraInputAttributes(['dir' => 'rtl'])
                        ->maxLength(255),

                    Textarea::make('seo_description.ar')
                        ->label('وصف SEO')
                        ->extraInputAttributes(['dir' => 'rtl'])
                        ->rows(3),
                ]),

        ]);
    }
}
