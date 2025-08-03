<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::table('withdrawals', function (Blueprint $table) {
            $table->string('withdrawal_id')->unique()->nullable()->after('id');
        });

        // Generate withdrawal_id for existing records
        \App\Models\Withdrawal::chunkById(100, function ($withdrawals) {
            foreach ($withdrawals as $withdrawal) {
                $latestWithdrawal = \App\Models\Withdrawal::whereNotNull('withdrawal_id')->latest('id')->first();
                $nextId = $latestWithdrawal ? (int) substr($latestWithdrawal->withdrawal_id, 3) + 1 : 101;
                $withdrawal->withdrawal_id = 'wdr' . $nextId;
                $withdrawal->save();
            }
        });

        Schema::table('withdrawals', function (Blueprint $table) {
            $table->string('withdrawal_id')->nullable(false)->change();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('withdrawals', function (Blueprint $table) {
            $table->dropColumn('withdrawal_id');
        });
    }
};
