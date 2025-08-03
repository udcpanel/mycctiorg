<?php

namespace App\Console\Commands;

use App\Models\Withdrawal;
use Carbon\Carbon;
use Illuminate\Console\Command;

class AutoRejectOldWithdrawals extends Command
{
    /**
     * The name and signature of the console command.
     *
     * @var string
     */
    protected $signature = 'withdrawals:auto-reject';

    /**
     * The console command description.
     *
     * @var string
     */
    protected $description = 'Automatically rejects pending withdrawal requests older than 3 days and refunds the amount.';

    /**
     * Execute the console command.
     */
    public function handle()
    {
        $thresholdDate = Carbon::now()->subDays(3);

        $oldWithdrawals = Withdrawal::where('status', 'pending')
            ->where('request_date', '<=', $thresholdDate)
            ->get();

        foreach ($oldWithdrawals as $withdrawal) {
            $withdrawal->status = 'rejected';
            $withdrawal->approved_date = now();
            $withdrawal->save();

            // Refund the amount to the user's commission balance
            $user = $withdrawal->user;
            if ($user) {
                $user->commission_balance += $withdrawal->amount;
                $user->save();
            }

            $this->info("Withdrawal #{$withdrawal->id} auto-rejected and refunded.");
        }

        $this->info('Auto-rejection of old withdrawals completed.');
    }
}
