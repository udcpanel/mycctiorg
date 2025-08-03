<?php
// app/Exports/ApplicationsExport.php
namespace App\Exports;

use Maatwebsite\Excel\Concerns\FromCollection;

class ApplicationsExport implements FromCollection
{
    protected $applications;

    public function __construct($applications)
    {
        $this->applications = $applications;
    }

    public function collection()
    {
        return $this->applications->map(function ($app) {
            return [
                'Application Number' => $app->application_number,
                'Name' => $app->name,
                'Course' => $app->course_title,
                'Batch' => $app->batch,
                'Status' => $app->status,
                'Contact Number' => $app->contact_number,
                'Email' => $app->email,
                // add other fields as needed
            ];
        });
    }
}
