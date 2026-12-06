<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\Relations\BelongsTo;


class ContactMessage extends Model
{
    protected $fillable = [
        'customer_id',
        'name',
        'email',
        'company',
        'phone',
        'subject',
        'service',
        'message',
        'status',
        'admin_notes',
        'read_at',
    ];

    public function replies(): HasMany
    {
        return $this->hasMany(ContactMessageReply::class);
    }

    protected function casts(): array
    {
        return [
            'read_at' => 'datetime',
        ];
    }

    public function customer(): BelongsTo
    {
        return $this->belongsTo(Customer::class);
    }
}