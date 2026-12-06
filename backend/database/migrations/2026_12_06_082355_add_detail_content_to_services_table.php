<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('services', function (Blueprint $table) {
            $table->json('subtitle')->nullable();
            $table->json('overview')->nullable();
            $table->json('capabilities')->nullable();
            $table->json('benefits')->nullable();
            $table->json('keywords')->nullable();
        });
    }

    public function down(): void
    {
        Schema::table('services', function (Blueprint $table) {
            $table->dropColumn([
                'subtitle',
                'overview',
                'capabilities',
                'benefits',
                'keywords',
            ]);
        });
    }
};