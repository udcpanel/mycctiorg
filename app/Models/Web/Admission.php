<?php

namespace App\Models\Web;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Carbon;
use App\Models\User;

class Admission extends Model
{
    protected $table = 'applications';

    protected $fillable = [
        'application_number',
        'name',
        'father_name',
        'mother_name',
        'date_of_birth',
        'age',
        'gender',
        'nationality',
        'photo_path',
        'course_title',
        'course_id',
        'course_fee',
        'batch',
        'preferred_batch_time',
        'present_address',
        'permanent_address',
        'contact_number',
        'email',
        'educational_qualification',
        'occupation',
        'religion',
        'nid_type',
        'nid_or_birth_or_passport',
        'referred_by',
        'referral_commission',
        'status',
        'approved_by',
        'approved_at',
    ];

    protected $casts = [
        'date_of_birth' => 'date',
        'approved_at' => 'datetime',
    ];

    protected static function boot()
    {
        parent::boot();

        static::creating(function (self $model) {
            if (!$model->application_number) {
                $model->application_number = self::nextNumber();
            }
            if ($model->date_of_birth && !$model->age) {
                $model->age = Carbon::parse($model->date_of_birth)->age;
            }
        });
    }

    public static function nextNumber(): string
    {
        // Start application_number from 100001 plus max id
        return str_pad(static::max('id') + 100001, 6, '0', STR_PAD_LEFT);
    }

    public function referrer()
    {
        return $this->belongsTo(User::class, 'referred_by');
    }

    public function approver()
    {
        return $this->belongsTo(User::class, 'approved_by');
    }
}
