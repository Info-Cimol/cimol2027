<?php

declare(strict_types=1);

namespace App\Database\Migrations;

use CodeIgniter\Database\Migration;

final class CreateNoticiaImagens extends Migration
{
    public function up(): void
    {
        $this->forge->addField([
            'id' => ['type' => 'BIGINT', 'unsigned' => true, 'auto_increment' => true],
            'noticia_id' => ['type' => 'BIGINT', 'unsigned' => true],
            'arquivo_path' => ['type' => 'VARCHAR', 'constraint' => 255],
            'legenda' => ['type' => 'VARCHAR', 'constraint' => 255, 'null' => true],
            'capa' => ['type' => 'TINYINT', 'constraint' => 1, 'default' => 0],
            'ordem' => ['type' => 'SMALLINT', 'unsigned' => true, 'default' => 0],
            'created_at' => ['type' => 'DATETIME', 'null' => true],
            'updated_at' => ['type' => 'DATETIME', 'null' => true],
            'deleted_at' => ['type' => 'DATETIME', 'null' => true],
        ]);
        $this->forge->addKey('id', true);
        $this->forge->addKey(['noticia_id', 'ordem'], false, false, 'idx_noticia_imagens_ordem');
        $this->forge->addKey(['noticia_id', 'capa'], false, false, 'idx_noticia_imagens_capa');
        $this->forge->addForeignKey(
            'noticia_id',
            'noticias',
            'id',
            'CASCADE',
            'CASCADE',
            'fk_noticia_imagens_noticias',
        );
        $this->forge->createTable('noticia_imagens', true, [
            'ENGINE' => 'InnoDB',
            'CHARSET' => 'utf8mb4',
            'COLLATE' => 'utf8mb4_unicode_ci',
        ]);
    }

    public function down(): void
    {
        $this->forge->dropTable('noticia_imagens', true);
    }
}
