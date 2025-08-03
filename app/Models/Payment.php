<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Payment extends Model
{
    use HasFactory;

    protected $fillable = [
        'application_number',
        'amount',
        'status',
        'method',
        'mobile',
        'transaction_id',
        'paid_at',
        'verified_at',
        'notes',
        'account_number',
        'application_id',
    ];

    public function application()
    {
        return $this->belongsTo(Application::class, 'application_id');
    }
}
