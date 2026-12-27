<?php

declare(strict_types=1);

namespace App\Database\Seeds;

use CodeIgniter\Database\Seeder;
use RuntimeException;

final class UserSeeder extends Seeder
{
    public function run(): void
    {
        $password = getenv('SEED_DEFAULT_PASSWORD');

        if (! is_string($password) || $password === '') {
            throw new RuntimeException('Defina SEED_DEFAULT_PASSWORD no .env antes de executar os seeders.');
        }

        $users = [
            [
                'nome' => 'Administrador CIMOL',
                'email' => 'admin@cimol.local',
                'matricula' => null,
                'role' => 'admin',
            ],
            [
                'nome' => 'Servidor de Exemplo',
                'email' => 'servidor@cimol.local',
                'matricula' => 'SERV-0001',
                'role' => 'servidor',
            ],
            [
                'nome' => 'Estudante de Exemplo',
                'email' => 'estudante@cimol.local',
                'matricula' => 'ALU-0001',
                'role' => 'estudante',
            ],
        ];

        foreach ($users as $user) {
            $exists = $this->db->table('users')
                ->where('email', $user['email'])
                ->countAllResults() > 0;

            if ($exists) {
                continue;
            }

            $this->db->table('users')->insert([
                ...$user,
                'password_hash' => password_hash($password, PASSWORD_DEFAULT),
                'ativo' => 1,
                'created_at' => date('Y-m-d H:i:s'),
                'updated_at' => date('Y-m-d H:i:s'),
            ]);
        }
    }
}
