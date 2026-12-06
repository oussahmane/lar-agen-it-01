
<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('contact_messages', function (Blueprint $table) {
            $table->foreignId('customer_id')
                ->nullable()
                ->after('id')
                ->constrained()
                ->nullOnDelete();
        });

        // Import existing contacts into the customers table.
        DB::table('contact_messages')
            ->orderBy('id')
            ->chunk(100, function ($messages) {
                foreach ($messages as $message) {
                    DB::table('customers')->updateOrInsert(
                        ['email' => $message->email],
                        [
                            'name' => $message->name,
                            'company' => $message->company,
                            'phone' => $message->phone,
                            'updated_at' => now(),
                        ]
                    );

                    $customer = DB::table('customers')
                        ->where('email', $message->email)
                        ->first();

                    DB::table('contact_messages')
                        ->where('id', $message->id)
                        ->update([
                            'customer_id' => $customer->id,
                        ]);
                }
            });
    }

    public function down(): void
    {
        Schema::table('contact_messages', function (Blueprint $table) {
            $table->dropConstrainedForeignId('customer_id');
        });
    }
};
