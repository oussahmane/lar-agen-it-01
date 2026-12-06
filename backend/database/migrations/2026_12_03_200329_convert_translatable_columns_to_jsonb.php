
<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Support\Facades\DB;

return new class extends Migration
{
    public function up(): void
    {
        $columns = [
            'services' => [
                'title',
                'excerpt',
                'description',
                'features',
                'seo_title',
                'seo_description',
            ],
            'projects' => [
                'title',
                'excerpt',
                'description',
                'seo_title',
                'seo_description',
            ],
        ];

        foreach ($columns as $table => $fields) {
            foreach ($fields as $column) {
                DB::statement(
                    "ALTER TABLE {$table} ALTER COLUMN {$column} TYPE jsonb USING {$column}::jsonb"
                );
            }
        }
    }

    public function down(): void
    {
        $columns = [
            'services' => [
                'title',
                'excerpt',
                'description',
                'features',
                'seo_title',
                'seo_description',
            ],
            'projects' => [
                'title',
                'excerpt',
                'description',
                'seo_title',
                'seo_description',
            ],
        ];

        foreach ($columns as $table => $fields) {
            foreach ($fields as $column) {
                DB::statement(
                    "ALTER TABLE {$table} ALTER COLUMN {$column} TYPE json USING {$column}::json"
                );
            }
        }
    }
};
