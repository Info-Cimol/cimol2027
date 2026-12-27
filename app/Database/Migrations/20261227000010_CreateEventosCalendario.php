<?php

declare(strict_types=1);

namespace App\Database\Migrations;

use CodeIgniter\Database\Migration;

final class CreateEventosCalendario extends Migration
{
    public function up(): void
    {
        $this->forge->addField([
            'id' => ['type' => 'BIGINT', 'unsigned' => true, 'auto_increment' => true],
            'titulo' => ['type' => 'VARCHAR', 'constraint' => 200],
            'tipo' => [
                'type' => 'ENUM',
                'constraint' => [
                    'conselho_classe',
                    'interseries',
                    'entrega_notas',
                    'inicio_aulas',
                    'entrega_boletins',
                    'outro',
                ],
            ],
            'descricao' => ['type' => 'TEXT', 'null' => true],
            'data_inicio' => ['type' => 'DATETIME'],
            'data_fim' => ['type' => 'DATETIME', 'null' => true],
            'dia_inteiro' => ['type' => 'TINYINT', 'constraint' => 1, 'default' => 0],
            'visibilidade' => ['type' => 'ENUM', 'constraint' => ['publico', 'privado'], 'default' => 'publico'],
            'criado_por' => ['type' => 'BIGINT', 'unsigned' => true, 'null' => true],
            'created_at' => ['type' => 'DATETIME', 'null' => true],
            'updated_at' => ['type' => 'DATETIME', 'null' => true],
            'deleted_at' => ['type' => 'DATETIME', 'null' => true],
        ]);
        $this->forge->addKey('id', true);
        $this->forge->addKey(['data_inicio', 'data_fim'], false, false, 'idx_eventos_data_inicio_fim');
        $this->forge->addKey(['visibilidade', 'data_inicio'], false, false, 'idx_eventos_visibilidade_data');
        $this->forge->addKey(['tipo', 'data_inicio'], false, false, 'idx_eventos_tipo_data');
        $this->forge->addKey('criado_por', false, false, 'idx_eventos_criador');
        $this->forge->addForeignKey('criado_por', 'users', 'id', 'SET NULL', 'CASCADE', 'fk_eventos_criadores');
        $this->forge->createTable('eventos_calendario', true, [
            'ENGINE' => 'InnoDB',
            'CHARSET' => 'utf8mb4',
            'COLLATE' => 'utf8mb4_unicode_ci',
        ]);
    }

    public function down(): void
    {
        $this->forge->dropTable('eventos_calendario', true);
    }
}
