<?php

declare(strict_types=1);

namespace App\Database\Migrations;

use CodeIgniter\Database\Migration;

final class CreateEstudanteTurmas extends Migration
{
    public function up(): void
    {
        $this->forge->addField([
            'id' => ['type' => 'BIGINT', 'unsigned' => true, 'auto_increment' => true],
            'user_id' => ['type' => 'BIGINT', 'unsigned' => true],
            'turma_id' => ['type' => 'BIGINT', 'unsigned' => true],
            'ativo' => ['type' => 'TINYINT', 'constraint' => 1, 'default' => 1],
            'created_at' => ['type' => 'DATETIME', 'null' => true],
            'updated_at' => ['type' => 'DATETIME', 'null' => true],
            'deleted_at' => ['type' => 'DATETIME', 'null' => true],
        ]);
        $this->forge->addKey('id', true);
        $this->forge->addUniqueKey(['user_id', 'turma_id'], 'uk_estudante_turmas_vinculo');
        $this->forge->addKey(['user_id', 'ativo'], false, false, 'idx_estudante_turmas_usuario_ativo');
        $this->forge->addKey(['turma_id', 'ativo'], false, false, 'idx_estudante_turmas_turma_ativo');
        $this->forge->addForeignKey('user_id', 'users', 'id', 'CASCADE', 'CASCADE', 'fk_estudante_turmas_users');
        $this->forge->addForeignKey('turma_id', 'turmas', 'id', 'CASCADE', 'CASCADE', 'fk_estudante_turmas_turmas');
        $this->forge->createTable('estudante_turmas', true, [
            'ENGINE' => 'InnoDB',
            'CHARSET' => 'utf8mb4',
            'COLLATE' => 'utf8mb4_unicode_ci',
        ]);
    }

    public function down(): void
    {
        $this->forge->dropTable('estudante_turmas', true);
    }
}
