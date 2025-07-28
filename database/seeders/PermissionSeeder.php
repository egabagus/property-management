<?php

namespace Database\Seeders;

use App\Models\Permission;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\File;
use Illuminate\Support\Str;

class PermissionSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $modelsPath = app_path('Models');
        $files = File::allFiles($modelsPath);

        $actions = ['create', 'read', 'update', 'delete'];

        foreach ($files as $file) {
            $className = Str::before($file->getFilename(), '.php');
            $model = Str::kebab($className);

            foreach ($actions as $action) {
                Permission::firstOrCreate(['name' => "$model:$action", 'guard_name' => 'web']);
            }
        }
    }
}
