<?php

declare(strict_types=1);

namespace App\Database\Seeds;

use CodeIgniter\Database\Seeder;

final class InitialSetupSeeder extends Seeder
{
    public function run(): void
    {
        $this->call(UserSeeder::class);
        $this->call(NoticiaCategoriaSeeder::class);
        $this->call(PaginaInstitucionalSeeder::class);

        $environment = getenv('CI_ENVIRONMENT') ?: 'development';

        if (in_array($environment, ['development', 'testing'], true)) {
            $this->call(DemoAcademicoSeeder::class);
        }
    }
}
