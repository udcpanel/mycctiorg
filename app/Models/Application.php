<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Facades\Storage;

class Application extends Model
{
    protected $fillable = [
        'application_number', 'name', 'father_name', 'mother_name', 'date_of_birth', 'age', 'gender',
        'nationality', 'photo_path', 'course_title', 'course_id', 'course_fee', 'batch', 'preferred_batch_time',
        'present_address', 'permanent_address', 'contact_number', 'email', 'educational_qualification',
        'occupation', 'religion', 'nid_type', 'nid_or_birth_or_passport', 'referred_by', 'status',
        'rejection_reason', 'approved_by', 'approved_at', 'admin_notes', 'user_id', 'commission_paid_at','referral_commission',
    ];

    public function user()
    {
        return $this->belongsTo(User::class);
    }

    protected $appends = ['photo_url', 'photo_base64'];

    protected $casts = [
        'commission_paid_at' => 'datetime',
    ];

    protected static function boot()
    {
        parent::boot();

        static::deleting(function ($application) {
            if ($application->photo_path) {
                Storage::disk('public')->delete($application->photo_path);
            }
        });
    }

    // Accessor to return the base64 encoded photo for PDF embedding
    public function getPhotoBase64Attribute()
    {
        if ($this->photo_path && Storage::disk('public')->exists($this->photo_path)) {
            $path = Storage::disk('public')->path($this->photo_path);
            $type = pathinfo($path, PATHINFO_EXTENSION);
            $data = file_get_contents($path);
            return 'data:image/' . $type . ';base64,' . base64_encode($data);
        }
        return null;
    }

    // Accessor to return the full photo URL
    public function getPhotoUrlAttribute()
    {
        return $this->photo_path
            ? asset('storage/' . $this->photo_path)
            : null;
    }

    // Relationship example: referral user
    public function referredByUser()
    {
        return $this->belongsTo(User::class, 'referred_by');
    }

    // Relationship with the user who approved the application
    public function approvedBy()
    {
        return $this->belongsTo(User::class, 'approved_by');
    }

    public function course()
    {
        return $this->belongsTo(CourseList::class, 'course_id', 'course_id');
    }

    public function batch()
    {
        return $this->belongsTo(Batch::class, 'batch', 'batch_number');
    }

    public function latestPayment()
    {
        return $this->hasOne(Payment::class)->latestOfMany();
    }

    public function payments()
    {
        return $this->hasMany(Payment::class, 'application_id');
    }
}
