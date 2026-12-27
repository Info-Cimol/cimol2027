<?php

declare(strict_types=1);

namespace App\Database\Migrations;

use CodeIgniter\Database\Migration;

final class CreateCursos extends Migration
{
    public function up(): void
    {
        $this->forge->addField([
            'id' => ['type' => 'BIGINT', 'unsigned' => true, 'auto_increment' => true],
            'nome' => ['type' => 'VARCHAR', 'constraint' => 150],
            'slug' => ['type' => 'VARCHAR', 'constraint' => 180],
            'modalidade' => ['type' => 'ENUM', 'constraint' => ['integrado', 'concomitante']],
            'descricao_curta' => ['type' => 'VARCHAR', 'constraint' => 500],
            'descricao_completa' => ['type' => 'TEXT'],
            'carga_horaria_total' => ['type' => 'INT', 'unsigned' => true],
            'duracao_texto' => ['type' => 'VARCHAR', 'constraint' => 100],
            'ativo' => ['type' => 'TINYINT', 'constraint' => 1, 'default' => 1],
            'created_at' => ['type' => 'DATETIME', 'null' => true],
            'updated_at' => ['type' => 'DATETIME', 'null' => true],
            'deleted_at' => ['type' => 'DATETIME', 'null' => true],
        ]);
        $this->forge->addKey('id', true);
        $this->forge->addUniqueKey('slug', 'uk_cursos_slug');
        $this->forge->addKey(['modalidade', 'ativo'], false, false, 'idx_cursos_modalidade_ativo');
        $this->forge->createTable('cursos', true, [
            'ENGINE' => 'InnoDB',
            'CHARSET' => 'utf8mb4',
            'COLLATE' => 'utf8mb4_unicode_ci',
        ]);
    }

    public function down(): void
    {
        $this->forge->dropTable('cursos', true);
    }
}
