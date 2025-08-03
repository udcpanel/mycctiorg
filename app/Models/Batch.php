<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Batch extends Model
{
    use HasFactory;

    // Explicitly define the table name
    protected $table = 'batches';

    protected $fillable = [
        'batch_number',
        'batch_name', 
        'batch_session',
        'admission_start_date',
        'admission_end_date',
        'is_admission_ongoing'
    ];

    protected $casts = [
        'admission_start_date' => 'date',
        'admission_end_date' => 'date',
        'is_admission_ongoing' => 'boolean'
    ];
}