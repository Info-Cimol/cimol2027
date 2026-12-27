<?php

declare(strict_types=1);

namespace App\Database\Migrations;

use CodeIgniter\Database\Migration;

final class CreateTurmas extends Migration
{
    public function up(): void
    {
        $this->forge->addField([
            'id' => ['type' => 'BIGINT', 'unsigned' => true, 'auto_increment' => true],
            'curso_id' => ['type' => 'BIGINT', 'unsigned' => true],
            'codigo' => ['type' => 'VARCHAR', 'constraint' => 30],
            'turno' => ['type' => 'ENUM', 'constraint' => ['manha', 'tarde', 'noite']],
            'ano_letivo' => ['type' => 'YEAR'],
            'ativo' => ['type' => 'TINYINT', 'constraint' => 1, 'default' => 1],
            'created_at' => ['type' => 'DATETIME', 'null' => true],
            'updated_at' => ['type' => 'DATETIME', 'null' => true],
            'deleted_at' => ['type' => 'DATETIME', 'null' => true],
        ]);
        $this->forge->addKey('id', true);
        $this->forge->addUniqueKey('codigo', 'uk_turmas_codigo');
        $this->forge->addKey(['curso_id', 'ano_letivo', 'ativo'], false, false, 'idx_turmas_curso_ano_ativo');
        $this->forge->addForeignKey('curso_id', 'cursos', 'id', 'RESTRICT', 'CASCADE', 'fk_turmas_cursos');
        $this->forge->createTable('turmas', true, [
            'ENGINE' => 'InnoDB',
            'CHARSET' => 'utf8mb4',
            'COLLATE' => 'utf8mb4_unicode_ci',
        ]);
    }

    public function down(): void
    {
        $this->forge->dropTable('turmas', true);
    }
}
