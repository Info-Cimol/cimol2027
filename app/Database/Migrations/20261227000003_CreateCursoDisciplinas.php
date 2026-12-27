<?php

declare(strict_types=1);

namespace App\Database\Migrations;

use CodeIgniter\Database\Migration;

final class CreateCursoDisciplinas extends Migration
{
    public function up(): void
    {
        $this->forge->addField([
            'id' => ['type' => 'BIGINT', 'unsigned' => true, 'auto_increment' => true],
            'curso_id' => ['type' => 'BIGINT', 'unsigned' => true],
            'nome' => ['type' => 'VARCHAR', 'constraint' => 150],
            'codigo' => ['type' => 'VARCHAR', 'constraint' => 30, 'null' => true],
            'periodo_etapa' => ['type' => 'VARCHAR', 'constraint' => 50],
            'carga_horaria' => ['type' => 'SMALLINT', 'unsigned' => true],
            'ementa' => ['type' => 'TEXT', 'null' => true],
            'ordem' => ['type' => 'SMALLINT', 'unsigned' => true, 'default' => 0],
            'created_at' => ['type' => 'DATETIME', 'null' => true],
            'updated_at' => ['type' => 'DATETIME', 'null' => true],
            'deleted_at' => ['type' => 'DATETIME', 'null' => true],
        ]);
        $this->forge->addKey('id', true);
        $this->forge->addKey(['curso_id', 'periodo_etapa', 'ordem'], false, false, 'idx_curso_disciplinas_grade');
        $this->forge->addUniqueKey(['curso_id', 'nome'], 'uk_curso_disciplinas_nome');
        $this->forge->addForeignKey('curso_id', 'cursos', 'id', 'CASCADE', 'CASCADE', 'fk_curso_disciplinas_cursos');
        $this->forge->createTable('curso_disciplinas', true, [
            'ENGINE' => 'InnoDB',
            'CHARSET' => 'utf8mb4',
            'COLLATE' => 'utf8mb4_unicode_ci',
        ]);
    }

    public function down(): void
    {
        $this->forge->dropTable('curso_disciplinas', true);
    }
}
