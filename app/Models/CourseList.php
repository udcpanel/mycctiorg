<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

use Illuminate\Database\Eloquent\Casts\Attribute;
use Illuminate\Support\Facades\Storage;

class CourseList extends Model
{
    // Explicitly declare the table name
    protected $table = 'courses_list';

    // Fillable fields for mass assignment
    protected $fillable = [
        'title',
        'course_id',
        'description',
        'duration',
        'course_fee',
        'category',
        'lessons',
        'image',
        'discount',
        'referral_commission',
    ];

    /**
     * The accessors to append to the model's array form.
     *
     * @var array
     */
    protected $appends = ['url'];

    public function quizzes()
    {
        return $this->hasMany(Quiz::class, 'course_id');
    }

    /**
     * Get the full URL for the course image.
     *
     * @return \Illuminate\Database\Eloquent\Casts\Attribute
     */
    protected function image(): Attribute
    {
        return Attribute::make(
            get: fn ($value) => $value ? Storage::url($value) : null,
        );
    }

    /**
     * Get the URL for the course details page.
     *
     * @return \Illuminate\Database\Eloquent\Casts\Attribute
     */
    protected function url(): Attribute
    {
        return Attribute::make(
            get: fn () => route('courses.show', $this->course_id),
        );
    }

    /**
     * Get the route key for the model.
     *
     * @return string
     */
    public function getRouteKeyName()
    {
        return 'course_id';
    }
}