<?php

namespace Database\Seeders;

use App\Models\Branch;
use App\Models\Counter;
use App\Models\Employee;
use App\Models\Role;
use App\Models\Service;
use App\Models\Token;
use App\Models\User;

// use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use App\Utils\DevelopmentData;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class DatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        foreach (DevelopmentData::$USERS as $userData) {
            User::create($userData);
        }

        foreach (DevelopmentData::$BRANCHES as $branch) {
            Branch::create($branch);
        }

        foreach (DevelopmentData::$SERVICES as $service) {
            Service::create($service);
        }

        foreach (DevelopmentData::$COUNTERS as $counter) {
            Counter::create($counter);
        }

        foreach (DevelopmentData::$EMPLOYEES as $employee) {
            Employee::create($employee);
        }

        // foreach (DevelopmentData::$TOKENS as $token) {
        //     Token::create($token);
        // }
//********************************** Seeding_Data_for_Pivot_Tables ********************************\\

        //BRANCH_SERVICE
        foreach (DevelopmentData::$BRANCH_SERVICE as $data) {
            DB::table('branch_service')->insert($data);
        }

        //COUNTER_SERVICE
        foreach (DevelopmentData::$COUNTER_SERVICE as $data) {
            DB::table('counter_service')->insert($data);
        }

    }
}
