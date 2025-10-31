<?php

namespace Database\Seeders;

use App\Models\User;

use App\Utils\DevelopmentData;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class UserSeeder extends Seeder
{
    public function run(): void
    {
        foreach (DevelopmentData::$USERS as $userData) {
            User::create($userData);
        }
    }
}
