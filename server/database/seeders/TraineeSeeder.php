<?php

namespace Database\Seeders;

use App\Models\Trainee;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class TraineeSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
         $user = \App\Models\User::first();
    Trainee::factory()->count(50)->create([
        'user_id' => $user->id,
    ]);
    }
}
