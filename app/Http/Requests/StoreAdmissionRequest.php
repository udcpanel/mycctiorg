<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class StoreAdmissionRequest extends FormRequest
{
    public function authorize()
    {
        return true; // Adjust if you want authorization logic
    }

    public function rules()
    {
        return [
            'application_number' => ['required', 'string'],
            'name' => ['required', 'string', 'max:40'],
            'father_name' => ['required', 'string', 'max:40'],
            'mother_name' => ['required', 'string', 'max:40'],
            'date_of_birth' => ['required', 'date'],
            'age' => ['nullable', 'numeric'],
            'gender' => ['required'],
            'nationality' => ['required', 'string'],
            'photo' => ['nullable', 'image', 'max:5120'],
            'photo_path' => ['nullable', 'string'],

            'course_id' => ['required', 'exists:courses_list,course_id'],

            'batch' => ['required', 'string'],
            'preferred_batch_time' => ['required', 'string'],

            'present_address' => ['required', 'string'],
            'permanent_address' => ['required', 'string'],
            'contact_number' => ['required', 'regex:/^01[3-9][0-9]{8}$/'],
            'email' => ['nullable', 'email'],

            'educational_qualification' => ['required', 'string'],
            'occupation' => ['required', 'string'],
            'religion' => ['required', 'string'],

            'nid_type' => ['required', 'in:NID,Birth Certificate,Passport'],
            'nid_or_birth_or_passport' => ['required', 'string'],

            'referred_by' => ['nullable', 'digits:6'],
        ];
    }
}
