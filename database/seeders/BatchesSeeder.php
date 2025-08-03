<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class BatchesSeeder extends Seeder
{
    public function run(): void
    {
        DB::table('batches')->insert([
            [
                'batch_number' => '140',
                'batch_name' => 'Batch Alpha',
                'batch_session' => '2024-2025',
                'admission_start_date' => '2024-06-01',
                'admission_end_date' => '2024-06-30',
                'is_admission_ongoing' => true,
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'batch_number' => '141',
                'batch_name' => 'Batch Beta',
                'batch_session' => '2024-2025',
                'admission_start_date' => '2024-07-01',
                'admission_end_date' => '2024-07-31',
                'is_admission_ongoing' => true,
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'batch_number' => '142',
                'batch_name' => 'Batch Gamma',
                'batch_session' => '2024-2025',
                'admission_start_date' => '2024-08-01',
                'admission_end_date' => '2024-08-31',
                'is_admission_ongoing' => true,
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'batch_number' => '143',
                'batch_name' => 'Batch Delta',
                'batch_session' => '2024-2025',
                'admission_start_date' => '2024-09-01',
                'admission_end_date' => '2024-09-30',
                'is_admission_ongoing' => true,
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'batch_number' => '144',
                'batch_name' => 'Batch Epsilon',
                'batch_session' => '2024-2025',
                'admission_start_date' => '2024-10-01',
                'admission_end_date' => '2024-10-31',
                'is_admission_ongoing' => false,
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'batch_number' => '145',
                'batch_name' => 'Batch Zeta',
                'batch_session' => '2024-2025',
                'admission_start_date' => '2024-11-01',
                'admission_end_date' => '2024-11-30',
                'is_admission_ongoing' => false,
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'batch_number' => '146',
                'batch_name' => 'Batch Eta',
                'batch_session' => '2024-2025',
                'admission_start_date' => '2024-12-01',
                'admission_end_date' => '2024-12-31',
                'is_admission_ongoing' => false,
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'batch_number' => '147',
                'batch_name' => 'Batch Theta',
                'batch_session' => '2025-2026',
                'admission_start_date' => '2025-01-01',
                'admission_end_date' => '2025-01-31',
                'is_admission_ongoing' => true,
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'batch_number' => '148',
                'batch_name' => 'Batch Iota',
                'batch_session' => '2025-2026',
                'admission_start_date' => '2025-02-01',
                'admission_end_date' => '2025-02-28',
                'is_admission_ongoing' => true,
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'batch_number' => '149',
                'batch_name' => 'Batch Kappa',
                'batch_session' => '2025-2026',
                'admission_start_date' => '2025-03-01',
                'admission_end_date' => '2025-03-31',
                'is_admission_ongoing' => false,
                'created_at' => now(),
                'updated_at' => now(),
            ],
        ]);
    }
}
