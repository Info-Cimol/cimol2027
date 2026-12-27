<?php

declare(strict_types=1);

namespace App\Database\Migrations;

use CodeIgniter\Database\Migration;

final class CreateContatosMensagens extends Migration
{
    public function up(): void
    {
        $this->forge->addField([
            'id' => ['type' => 'BIGINT', 'unsigned' => true, 'auto_increment' => true],
            'nome' => ['type' => 'VARCHAR', 'constraint' => 150],
            'email' => ['type' => 'VARCHAR', 'constraint' => 254],
            'telefone' => ['type' => 'VARCHAR', 'constraint' => 30, 'null' => true],
            'assunto' => ['type' => 'VARCHAR', 'constraint' => 150],
            'mensagem' => ['type' => 'TEXT'],
            'lida' => ['type' => 'TINYINT', 'constraint' => 1, 'default' => 0],
            'respondida' => ['type' => 'TINYINT', 'constraint' => 1, 'default' => 0],
            'created_at' => ['type' => 'DATETIME', 'null' => true],
            'updated_at' => ['type' => 'DATETIME', 'null' => true],
            'deleted_at' => ['type' => 'DATETIME', 'null' => true],
        ]);
        $this->forge->addKey('id', true);
        $this->forge->addKey('email', false, false, 'idx_contatos_mensagens_email');
        $this->forge->addKey(['lida', 'respondida', 'created_at'], false, false, 'idx_contatos_mensagens_status_data');
        $this->forge->createTable('contatos_mensagens', true, [
            'ENGINE' => 'InnoDB',
            'CHARSET' => 'utf8mb4',
            'COLLATE' => 'utf8mb4_unicode_ci',
        ]);
    }

    public function down(): void
    {
        $this->forge->dropTable('contatos_mensagens', true);
    }
}
