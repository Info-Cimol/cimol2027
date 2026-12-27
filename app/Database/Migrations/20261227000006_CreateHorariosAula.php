<?php

declare(strict_types=1);

namespace App\Database\Migrations;

use CodeIgniter\Database\Migration;

final class CreateHorariosAula extends Migration
{
    public function up(): void
    {
        $this->forge->addField([
            'id' => ['type' => 'BIGINT', 'unsigned' => true, 'auto_increment' => true],
            'turma_id' => ['type' => 'BIGINT', 'unsigned' => true],
            'disciplina_id' => ['type' => 'BIGINT', 'unsigned' => true],
            'docente_nome' => ['type' => 'VARCHAR', 'constraint' => 150],
            'dia_semana' => ['type' => 'TINYINT', 'constraint' => 1],
            'hora_inicio' => ['type' => 'TIME'],
            'hora_fim' => ['type' => 'TIME'],
            'sala' => ['type' => 'VARCHAR', 'constraint' => 100, 'null' => true],
            'created_at' => ['type' => 'DATETIME', 'null' => true],
            'updated_at' => ['type' => 'DATETIME', 'null' => true],
            'deleted_at' => ['type' => 'DATETIME', 'null' => true],
        ]);
        $this->forge->addKey('id', true);
        $this->forge->addKey(['turma_id', 'dia_semana', 'hora_inicio'], false, false, 'idx_horarios_turma_dia_inicio');
        $this->forge->addKey('disciplina_id', false, false, 'idx_horarios_disciplina');
        $this->forge->addForeignKey('turma_id', 'turmas', 'id', 'CASCADE', 'CASCADE', 'fk_horarios_turmas');
        $this->forge->addForeignKey(
            'disciplina_id',
            'curso_disciplinas',
            'id',
            'RESTRICT',
            'CASCADE',
            'fk_horarios_disciplinas',
        );
        $this->forge->createTable('horarios_aula', true, [
            'ENGINE' => 'InnoDB',
            'CHARSET' => 'utf8mb4',
            'COLLATE' => 'utf8mb4_unicode_ci',
        ]);
    }

    public function down(): void
    {
        $this->forge->dropTable('horarios_aula', true);
    }
}
