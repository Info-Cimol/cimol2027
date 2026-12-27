<?php

declare(strict_types=1);

namespace App\Database\Seeds;

use CodeIgniter\Database\Seeder;

final class PaginaInstitucionalSeeder extends Seeder
{
    public function run(): void
    {
        $paginas = [
            [
                'slug' => 'sobre-o-cimol',
                'titulo' => 'Sobre o CIMOL',
                'conteudo' => 'Conteúdo institucional a ser revisado pela escola.',
            ],
            [
                'slug' => 'historia',
                'titulo' => 'História',
                'conteudo' => 'Conteúdo histórico a ser revisado pela escola.',
            ],
            [
                'slug' => 'infraestrutura',
                'titulo' => 'Infraestrutura',
                'conteudo' => 'Conteúdo sobre a infraestrutura a ser revisado pela escola.',
            ],
        ];

        foreach ($paginas as $pagina) {
            $exists = $this->db->table('paginas_institucionais')
                ->where('slug', $pagina['slug'])
                ->countAllResults() > 0;

            if ($exists) {
                continue;
            }

            $this->db->table('paginas_institucionais')->insert([
                ...$pagina,
                'created_at' => date('Y-m-d H:i:s'),
                'updated_at' => date('Y-m-d H:i:s'),
            ]);
        }
    }
}
