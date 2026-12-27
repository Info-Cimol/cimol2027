<?php

declare(strict_types=1);

namespace App\Database\Seeds;

use CodeIgniter\Database\Seeder;

final class NoticiaCategoriaSeeder extends Seeder
{
    public function run(): void
    {
        $categorias = [
            ['nome' => 'Feiras', 'slug' => 'feiras', 'cor_badge' => '#1e4fa8'],
            ['nome' => 'Visitas Técnicas', 'slug' => 'visitas-tecnicas', 'cor_badge' => '#0e1b33'],
            ['nome' => 'Palestras', 'slug' => 'palestras', 'cor_badge' => '#f5b82e'],
            ['nome' => 'Hackathons', 'slug' => 'hackathons', 'cor_badge' => '#198754'],
            ['nome' => 'Eventos Institucionais', 'slug' => 'eventos-institucionais', 'cor_badge' => '#6f42c1'],
            ['nome' => 'Editais e Avisos', 'slug' => 'editais-e-avisos', 'cor_badge' => '#dc3545'],
        ];

        foreach ($categorias as $categoria) {
            $exists = $this->db->table('noticia_categorias')->where('slug', $categoria['slug'])->countAllResults() > 0;

            if ($exists) {
                continue;
            }

            $this->db->table('noticia_categorias')->insert([
                ...$categoria,
                'ativo' => 1,
                'created_at' => date('Y-m-d H:i:s'),
                'updated_at' => date('Y-m-d H:i:s'),
            ]);
        }
    }
}
