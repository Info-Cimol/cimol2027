<?php

declare(strict_types=1);

namespace App\Database\Migrations;

use CodeIgniter\Database\Migration;

final class CreateNoticias extends Migration
{
    public function up(): void
    {
        $this->forge->addField([
            'id' => ['type' => 'BIGINT', 'unsigned' => true, 'auto_increment' => true],
            'categoria_id' => ['type' => 'BIGINT', 'unsigned' => true],
            'autor_id' => ['type' => 'BIGINT', 'unsigned' => true, 'null' => true],
            'titulo' => ['type' => 'VARCHAR', 'constraint' => 200],
            'slug' => ['type' => 'VARCHAR', 'constraint' => 220],
            'resumo' => ['type' => 'VARCHAR', 'constraint' => 500],
            'conteudo' => ['type' => 'LONGTEXT'],
            'destaque' => ['type' => 'TINYINT', 'constraint' => 1, 'default' => 0],
            'status' => ['type' => 'ENUM', 'constraint' => ['rascunho', 'publicado'], 'default' => 'rascunho'],
            'publicado_em' => ['type' => 'DATETIME', 'null' => true],
            'created_at' => ['type' => 'DATETIME', 'null' => true],
            'updated_at' => ['type' => 'DATETIME', 'null' => true],
            'deleted_at' => ['type' => 'DATETIME', 'null' => true],
        ]);
        $this->forge->addKey('id', true);
        $this->forge->addUniqueKey('slug', 'uk_noticias_slug');
        $this->forge->addKey(['status', 'publicado_em'], false, false, 'idx_noticias_status_publicado');
        $this->forge->addKey(
            ['categoria_id', 'status', 'publicado_em'],
            false,
            false,
            'idx_noticias_categoria_status_data',
        );
        $this->forge->addKey('autor_id', false, false, 'idx_noticias_autor');
        $this->forge->addForeignKey(
            'categoria_id',
            'noticia_categorias',
            'id',
            'RESTRICT',
            'CASCADE',
            'fk_noticias_categorias',
        );
        $this->forge->addForeignKey(
            'autor_id',
            'users',
            'id',
            'SET NULL',
            'CASCADE',
            'fk_noticias_autores',
        );
        $this->forge->createTable('noticias', true, [
            'ENGINE' => 'InnoDB',
            'CHARSET' => 'utf8mb4',
            'COLLATE' => 'utf8mb4_unicode_ci',
        ]);
    }

    public function down(): void
    {
        $this->forge->dropTable('noticias', true);
    }
}
